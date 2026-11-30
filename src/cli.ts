import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { detectLanguage } from './detect';
import { check } from './engine';
import { COLOR, PLAIN, formatGithub, formatJson, formatRules, formatText } from './format';
import type { LanguagePack, Report } from './types';
import { VERSION } from './version';

export interface Io {
  out(s: string): void;
  err(s: string): void;
  readStdin(): Promise<string>;
  stdinIsTTY: boolean;
  stdoutIsTTY: boolean;
  env: Record<string, string | undefined>;
  cwd: string;
  platform: string;
}

export interface CliOptions {
  packs: LanguagePack[];
  /** Per-skill bundles check one language only. */
  fixed?: string;
  prog?: string;
}

const TEXT_EXT = /\.(md|markdown|mdx|txt|text)$/i;
const SKIP_DIRS = new Set(['node_modules', '.git', '.hg', '.svn', 'dist', 'build', 'vendor']);

function help(prog: string, packs: LanguagePack[], fixed?: string): string {
  const langs = packs.map((p) => p.code).join('|');
  return `plainvoice ${VERSION}: flag AI-writing tells in text and Markdown, offline, with line numbers and a 0-100 score.

Usage:
  ${prog} check <file|dir|glob|-> ... [options]
  ${prog} rules [--lang <code>]
  ${prog} --version

Options:
  -l, --lang <code>      ${fixed ? `${fixed} (this bundle checks one language)` : `${langs}|auto (default: auto, per file)`}
      --variant <tag>    regional variant, for example ${packs.flatMap((p) => p.variants.slice(0, 2)).slice(0, 6).join(', ')}
  -f, --format <fmt>     text|json|github (default: text)
      --fail-under <n>   exit with code 1 if any file scores below n
      --min-weight <n>   only list findings of weight n or more (1-3)
      --no-color         plain output (also when NO_COLOR is set)
  -h, --help             show this help

Directories are searched for .md, .markdown, .mdx and .txt files. Use - to read standard input.
Skip a region with <!-- plainvoice-disable --> ... <!-- plainvoice-enable -->,
or one line with <!-- plainvoice-disable-next-line -->.

Exit codes: 0 done, 1 a file scored below --fail-under, 2 usage or read error.
`;
}

function globToRegex(glob: string, caseless: boolean): RegExp {
  let re = '';
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i] ?? '';
    if (c === '*') {
      if (glob[i + 1] === '*') {
        const slash = glob[i + 2] === '/';
        re += slash ? '(?:.*/)?' : '.*';
        i += slash ? 2 : 1;
      } else re += '[^/]*';
    } else if (c === '?') re += '[^/]';
    else if ('\\^$+.()|{}[]'.includes(c)) re += `\\${c}`;
    else re += c;
  }
  return new RegExp(`^${re}$`, caseless ? 'i' : '');
}

function walk(dir: string, onFile: (path: string) => void): void {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  entries.sort((a, b) => a.name.localeCompare(b.name));
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name) && !e.name.startsWith('.')) walk(p, onFile);
    } else if (e.isFile()) onFile(p);
  }
}

/** Expands files, directories and globs (PowerShell and cmd pass globs through unexpanded). */
export function expandInputs(args: string[], io: Pick<Io, 'cwd' | 'platform'>): { files: string[]; errors: string[] } {
  const files: string[] = [];
  const errors: string[] = [];
  const win = io.platform === 'win32';
  for (const arg of args) {
    if (arg === '-') {
      files.push('-');
      continue;
    }
    const abs = resolve(io.cwd, arg);
    const target = existsSync(abs) ? abs : null;
    if (target) {
      if (statSync(target).isDirectory()) {
        const found: string[] = [];
        walk(target, (p) => TEXT_EXT.test(p) && found.push(p));
        if (found.length === 0) errors.push(`no .md or .txt files in ${arg}`);
        files.push(...found);
      } else files.push(target);
      continue;
    }
    if (/[*?]/.test(arg)) {
      const norm = win ? arg.replace(/\\/g, '/') : arg;
      const parts = norm.split('/');
      const firstGlob = parts.findIndex((p) => /[*?]/.test(p));
      const base = parts.slice(0, firstGlob).join('/') || '.';
      const re = globToRegex(norm.replace(/^\.\//, ''), win);
      const found: string[] = [];
      walk(resolve(io.cwd, base), (p) => {
        const rel = relative(io.cwd, p).replace(/\\/g, '/');
        const candidate = base.startsWith('/') || /^[A-Za-z]:/.test(base) ? p.replace(/\\/g, '/') : rel;
        if (re.test(candidate)) found.push(p);
      });
      if (found.length === 0) errors.push(`no files match ${arg}`);
      files.push(...found);
      continue;
    }
    errors.push(`no such file: ${arg}`);
  }
  return { files: [...new Set(files)], errors };
}

export async function runCli(argv: string[], options: CliOptions, io: Io): Promise<number> {
  const prog = options.prog ?? 'plainvoice';
  let parsed;
  try {
    parsed = parseArgs({
      args: argv,
      allowPositionals: true,
      options: {
        lang: { type: 'string', short: 'l' },
        variant: { type: 'string' },
        format: { type: 'string', short: 'f' },
        'fail-under': { type: 'string' },
        'min-weight': { type: 'string' },
        color: { type: 'boolean' },
        'no-color': { type: 'boolean' },
        help: { type: 'boolean', short: 'h' },
        version: { type: 'boolean' },
      },
    });
  } catch (e) {
    io.err(`${prog}: ${(e as Error).message}\nRun ${prog} --help for usage.\n`);
    return 2;
  }
  const v = parsed.values;
  const positionals = [...parsed.positionals];
  if (v.version) {
    io.out(`${VERSION}\n`);
    return 0;
  }
  let command = 'check';
  if (positionals[0] === 'check' || positionals[0] === 'rules' || positionals[0] === 'help') command = positionals.shift() ?? 'check';
  if (v.help || command === 'help') {
    io.out(help(prog, options.packs, options.fixed));
    return 0;
  }

  const useColor = v['no-color'] ? false : v.color ? true : io.stdoutIsTTY && !io.env.NO_COLOR;
  const st = useColor ? COLOR : PLAIN;
  const packByCode = new Map(options.packs.map((p) => [p.code, p]));

  let lang = (v.lang ?? options.fixed ?? 'auto').toLowerCase();
  let variant = v.variant;
  if (variant) {
    const prefix = variant.split(/[-_]/)[0]?.toLowerCase() ?? '';
    if (lang === 'auto' && packByCode.has(prefix)) lang = prefix;
  }
  if (options.fixed && lang !== options.fixed && lang !== 'auto') {
    io.err(`${prog}: this bundle checks ${options.fixed} only; use the full CLI (npx -y github:vladtarrow/plainvoice) for ${lang}\n`);
    return 2;
  }
  if (lang !== 'auto' && !packByCode.has(lang)) {
    io.err(`${prog}: unknown language "${lang}"; choose ${[...packByCode.keys()].join(', ')} or auto\n`);
    return 2;
  }
  if (variant) {
    const pack = lang === 'auto' ? undefined : packByCode.get(lang);
    const all = pack ? pack.variants : options.packs.flatMap((p) => p.variants);
    const canonical = all.find((x) => x.toLowerCase() === variant!.toLowerCase().replace('_', '-'));
    if (!canonical) {
      io.err(`${prog}: unknown variant "${variant}"${pack ? ` for ${lang}; choose ${pack.variants.join(', ')}` : ''}\n`);
      return 2;
    }
    variant = canonical;
  }

  if (command === 'rules') {
    const list = lang === 'auto' ? options.packs : [packByCode.get(lang)!];
    if (v.format === 'json') io.out(`${JSON.stringify(list.map((p) => ({ code: p.code, name: p.name, variants: p.variants, rules: p.rules.map((r) => ({ id: r.id, category: r.category, weight: r.weight, message: r.message, variants: r.variants })), checks: Object.keys(p.checks) })), null, 2)}\n`);
    else io.out(formatRules(list, st));
    return 0;
  }

  const format = (v.format ?? 'text').toLowerCase();
  if (!['text', 'json', 'github'].includes(format)) {
    io.err(`${prog}: unknown format "${format}"; choose text, json or github\n`);
    return 2;
  }
  const failUnder = v['fail-under'] !== undefined ? Number(v['fail-under']) : undefined;
  if (failUnder !== undefined && !(failUnder >= 0 && failUnder <= 100)) {
    io.err(`${prog}: --fail-under needs a number from 0 to 100\n`);
    return 2;
  }
  const minWeight = v['min-weight'] !== undefined ? Number(v['min-weight']) : undefined;
  if (minWeight !== undefined && ![1, 2, 3].includes(minWeight)) {
    io.err(`${prog}: --min-weight needs 1, 2 or 3\n`);
    return 2;
  }

  let inputs = positionals;
  if (inputs.length === 0) {
    if (io.stdinIsTTY) {
      io.err(`${prog}: no input files\nRun ${prog} --help for usage.\n`);
      return 2;
    }
    inputs = ['-'];
  }
  const { files, errors } = expandInputs(inputs, io);
  for (const e of errors) io.err(`${prog}: ${e}\n`);
  if (files.length === 0) return 2;

  const reports: Report[] = [];
  let readErrors = errors.length > 0;
  for (const file of files) {
    let text: string;
    try {
      text = file === '-' ? await io.readStdin() : readFileSync(file, 'utf8');
    } catch (e) {
      io.err(`${prog}: cannot read ${file}: ${(e as Error).message}\n`);
      readErrors = true;
      continue;
    }
    const detected = lang === 'auto';
    const code = detected ? detectLanguage(text, options.packs).code : lang;
    const pack = packByCode.get(code)!;
    const fileVariant = variant && pack.variants.includes(variant) ? variant : undefined;
    const result = check(text, pack, { variant: fileVariant, minWeight });
    const rel = file === '-' ? '' : relative(io.cwd, file);
    const shown = file === '-' ? undefined : (rel && !rel.startsWith('..') ? rel : file).replace(/\\/g, '/');
    reports.push({ file: shown, detected, ...result });
  }

  if (format === 'json') io.out(formatJson(reports));
  else if (format === 'github') io.out(formatGithub(reports));
  else io.out(formatText(reports, st));

  if (readErrors) return 2;
  if (failUnder !== undefined && reports.some((r) => r.score < failUnder)) return 1;
  return 0;
}

/** Real process IO. */
export function processIo(): Io {
  return {
    out: (s) => process.stdout.write(s),
    err: (s) => process.stderr.write(s),
    readStdin: () =>
      new Promise((resolve, reject) => {
        const chunks: Buffer[] = [];
        process.stdin.on('data', (c: Buffer) => chunks.push(c));
        process.stdin.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
        process.stdin.on('error', reject);
      }),
    stdinIsTTY: Boolean(process.stdin.isTTY),
    stdoutIsTTY: Boolean(process.stdout.isTTY),
    env: process.env,
    cwd: process.cwd(),
    platform: process.platform,
  };
}

/** Entry point shared by the full CLI and the per-skill bundles. */
export function main(options: CliOptions): void {
  runCli(process.argv.slice(2), options, processIo()).then(
    (code) => {
      process.exitCode = code;
    },
    (e: unknown) => {
      process.stderr.write(`${options.prog ?? 'plainvoice'}: ${(e as Error)?.stack ?? String(e)}\n`);
      process.exitCode = 2;
    },
  );
}

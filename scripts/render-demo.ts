/**
 * Renders real checker output as an SVG terminal for the README.
 * Runs the CLI in-process on files in docs/demo/ and converts its ANSI colours to SVG.
 * Usage: bun run demo
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { runCli, type Io } from '../src/cli';
import { PACKS } from '../src/packs/index';

const root = join(import.meta.dir, '..');

interface Seg {
  text: string;
  color?: string;
  bold?: boolean;
  dim?: boolean;
}

const PALETTE: Record<number, string> = { 31: '#ff7b72', 32: '#3fb950', 33: '#d29922', 36: '#39c5cf' };
const FG = '#e6edf3';
const DIM = '#8b949e';

function parseAnsi(line: string): Seg[] {
  const segs: Seg[] = [];
  let state: Omit<Seg, 'text'> = {};
  let last = 0;
  const re = /\u001b\[(\d+)m/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    if (m.index > last) segs.push({ text: line.slice(last, m.index), ...state });
    const code = Number(m[1]);
    if (code === 1) state = { ...state, bold: true };
    else if (code === 2) state = { ...state, dim: true };
    else if (code === 22) state = { ...state, bold: false, dim: false };
    else if (code === 39) state = { ...state, color: undefined };
    else if (PALETTE[code]) state = { ...state, color: PALETTE[code] };
    last = re.lastIndex;
  }
  if (last < line.length) segs.push({ text: line.slice(last), ...state });
  return segs;
}

/** Word-wraps a styled line at `cols`, continuing with a hanging indent. */
function wrap(segs: Seg[], cols: number, indent: number): Seg[][] {
  const words: Seg[] = [];
  for (const s of segs) for (const part of s.text.split(/(?<= )/)) if (part) words.push({ ...s, text: part });
  const lines: Seg[][] = [[]];
  let width = 0;
  for (const w of words) {
    if (width + w.text.trimEnd().length > cols && width > indent) {
      lines.push([{ text: ' '.repeat(indent) }]);
      width = indent;
    }
    lines[lines.length - 1]!.push(w);
    width += w.text.length;
  }
  return lines;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function capture(args: string[]): Promise<string> {
  let out = '';
  const io: Io = {
    out: (s) => {
      out += s;
    },
    err: (s) => {
      out += s;
    },
    readStdin: async () => '',
    stdinIsTTY: true,
    stdoutIsTTY: true,
    env: {},
    cwd: root,
    platform: 'linux',
  };
  await runCli(args, { packs: PACKS }, io);
  return out;
}

async function render(args: string[], file: string, cols = 104): Promise<void> {
  const output = await capture([...args, '--color']);
  const prompt: Seg[] = [{ text: '$ ', color: PALETTE[32] }, { text: `plainvoice ${args.join(' ')}` }];
  const rows: Seg[][] = [prompt];
  for (const line of output.replace(/\n+$/, '').split('\n')) rows.push(...wrap(parseAnsi(line), cols, 13));
  const font = 13;
  const lh = 19;
  const cw = font * 0.6;
  const padX = 18;
  const top = 44;
  const width = Math.ceil(cols * cw + padX * 2);
  const height = top + rows.length * lh + 16;
  const body = rows
    .map((segs, i) => {
      const spans = segs
        .map((s) => {
          const fill = s.dim ? DIM : (s.color ?? FG);
          return `<tspan fill="${fill}"${s.bold ? ' font-weight="700"' : ''}>${esc(s.text)}</tspan>`;
        })
        .join('');
      return `<text x="${padX}" y="${top + i * lh}" xml:space="preserve">${spans}</text>`;
    })
    .join('\n  ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="plainvoice ${esc(args.join(' '))}">
  <rect width="${width}" height="${height}" rx="10" fill="#0d1117"/>
  <circle cx="20" cy="18" r="6" fill="#ff5f57"/><circle cx="40" cy="18" r="6" fill="#febc2e"/><circle cx="60" cy="18" r="6" fill="#28c840"/>
  <g font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace" font-size="${font}">
  ${body}
  </g>
</svg>
`;
  writeFileSync(join(root, file), svg);
  console.log(`wrote ${file} (${rows.length} lines)`);
}

await render(['check', 'docs/demo/before.md', 'docs/demo/after.md'], 'docs/demo.svg');

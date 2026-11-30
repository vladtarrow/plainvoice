import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { VERSION } from '../src/version';
import { cli, fixture, ROOT } from './helpers';

describe('cli', () => {
  test('--version matches package.json', async () => {
    const r = await cli(['--version']);
    expect(r.code).toBe(0);
    expect(r.out.trim()).toBe(VERSION);
    expect(JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version).toBe(VERSION);
  });

  test('--help', async () => {
    const r = await cli(['--help']);
    expect(r.code).toBe(0);
    expect(r.out).toContain('Usage:');
    expect(r.out).toContain('--fail-under');
  });

  test('usage errors exit with 2', async () => {
    expect((await cli(['check', 'test/fixtures/en/ai.md', '--lang', 'xx'])).code).toBe(2);
    expect((await cli(['check', 'test/fixtures/en/ai.md', '--variant', 'en-XX'])).code).toBe(2);
    expect((await cli(['check', 'test/fixtures/en/ai.md', '--format', 'xml'])).code).toBe(2);
    expect((await cli(['check', 'test/fixtures/en/ai.md', '--fail-under', 'abc'])).code).toBe(2);
    expect((await cli(['check', 'no/such/file.md'])).code).toBe(2);
    expect((await cli(['check', '--bogus'])).code).toBe(2);
  });

  test('json output', async () => {
    const r = await cli(['check', 'test/fixtures/en/ai.md', '--format', 'json']);
    expect(r.code).toBe(0);
    const data = JSON.parse(r.out);
    expect(data.tool).toBe('plainvoice');
    expect(data.files[0].file).toBe('test/fixtures/en/ai.md');
    expect(data.files[0].lang).toBe('en');
    expect(data.files[0].score).toBeLessThan(40);
    expect(data.files[0].findings[0]).toHaveProperty('line');
  });

  test('--fail-under sets the exit code', async () => {
    expect((await cli(['check', 'test/fixtures/en/ai.md', '--fail-under', '70'])).code).toBe(1);
    expect((await cli(['check', 'test/fixtures/en/human.md', '--fail-under', '70'])).code).toBe(0);
  });

  test('reads standard input', async () => {
    const r = await cli(['check', '-', '--lang', 'en', '--format', 'json'], fixture('en', 'ai.md'));
    expect(JSON.parse(r.out).files[0].file).toBeUndefined();
    expect(JSON.parse(r.out).files[0].findings.length).toBeGreaterThan(5);
  });

  test('expands directories and globs', async () => {
    const dir = JSON.parse((await cli(['check', 'test/fixtures/en', '--format', 'json'])).out);
    expect(dir.files.map((f: { file: string }) => f.file)).toEqual(['test/fixtures/en/ai.md', 'test/fixtures/en/human.md']);
    const glob = JSON.parse((await cli(['check', 'test/fixtures/*/human.md', '--format', 'json'])).out);
    expect(glob.files.length).toBeGreaterThanOrEqual(1);
    expect(glob.files.every((f: { file: string }) => f.file.endsWith('/human.md'))).toBe(true);
  });

  test('github annotations', async () => {
    const r = await cli(['check', 'test/fixtures/en/ai.md', '--format', 'github']);
    const lines = r.out.trim().split('\n');
    expect(lines.every((l) => /^::(warning|notice) file=/.test(l))).toBe(true);
    expect(lines.some((l) => l.includes('line=3,col='))).toBe(true);
  });

  test('--min-weight hides weak findings but keeps the score', async () => {
    const all = JSON.parse((await cli(['check', 'test/fixtures/en/ai.md', '--format', 'json'])).out).files[0];
    const strong = JSON.parse((await cli(['check', 'test/fixtures/en/ai.md', '--format', 'json', '--min-weight', '3'])).out).files[0];
    expect(strong.findings.length).toBeLessThan(all.findings.length);
    expect(strong.findings.every((f: { weight: number }) => f.weight === 3)).toBe(true);
    expect(strong.score).toBe(all.score);
  });

  test('a variant implies its language', async () => {
    const r = JSON.parse((await cli(['check', '-', '--variant', 'en-gb', '--format', 'json'], 'Pick a color.')).out).files[0];
    expect(r.lang).toBe('en');
    expect(r.variant).toBe('en-GB');
    expect(r.findings.map((f: { rule: string }) => f.rule)).toContain('en.variants.us-uk-spelling');
  });

  test('rules command', async () => {
    const r = await cli(['rules', '--lang', 'en']);
    expect(r.code).toBe(0);
    expect(r.out).toContain('en.phrases.delve');
  });

  test('text output names the file, score and rule ids', async () => {
    const r = await cli(['check', 'test/fixtures/en/ai.md', '--no-color']);
    expect(r.out).toContain('test/fixtures/en/ai.md');
    expect(r.out).toMatch(/\d+\/100/);
    expect(r.out).toContain('en.phrases.scene-setting-opener');
    expect(r.out).not.toContain('\u001b[');
  });
});

describe('built bundles run on Node', () => {
  const node = (args: string[]) => Bun.spawnSync(['node', ...args], { cwd: ROOT, stdout: 'pipe', stderr: 'pipe' });

  test('dist/plainvoice.mjs', () => {
    const v = node(['dist/plainvoice.mjs', '--version']);
    expect(v.exitCode).toBe(0);
    expect(v.stdout.toString().trim()).toBe(VERSION);
    const r = node(['dist/plainvoice.mjs', 'check', 'test/fixtures/en/ai.md', '--format', 'json']);
    expect(r.exitCode).toBe(0);
    expect(JSON.parse(r.stdout.toString()).files[0].score).toBeLessThan(40);
  });

  for (const lang of ['en', 'zh', 'es', 'de', 'fr', 'it', 'pt']) {
    test(`skills/plainvoice-${lang}/scripts/check.mjs`, () => {
      const r = node([`skills/plainvoice-${lang}/scripts/check.mjs`, `test/fixtures/${lang}/human.md`, '--format', 'json']);
      expect(r.stderr.toString()).toBe('');
      expect(r.exitCode).toBe(0);
      const data = JSON.parse(r.stdout.toString());
      expect(data.files[0].lang).toBe(lang);
    });
  }
});

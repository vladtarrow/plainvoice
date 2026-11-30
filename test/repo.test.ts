import { describe, expect, test } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { PACKS } from '../src/packs/index';
import { VERSION } from '../src/version';
import { ROOT } from './helpers';

const LANGS = ['en', 'zh', 'es', 'de', 'fr', 'it', 'pt'];
const ANCHORS = ['phrases', 'structures', 'rhythm', 'punctuation', 'register', 'quotes', 'variants', 'formatting'];
const READMES: Record<string, string> = {
  'README.md': 'English',
  'README.zh-CN.md': '简体中文',
  'README.es.md': 'Español',
  'README.de.md': 'Deutsch',
  'README.fr.md': 'Français',
  'README.it.md': 'Italiano',
  'README.pt-BR.md': 'Português',
};

const read = (p: string) => readFileSync(join(ROOT, p), 'utf8');

function frontmatter(md: string): Record<string, string> {
  const lines = md.split('\n');
  if (lines[0] !== '---') return {};
  const out: Record<string, string> = {};
  for (let i = 1; i < lines.length && lines[i] !== '---'; i++) {
    const m = (lines[i] ?? '').match(/^([a-z_-]+):\s*(.*)$/);
    if (m && m[1]) out[m[1]] = m[2] ?? '';
  }
  return out;
}

/** Relative Markdown links outside code, as [target, anchor]. */
function links(md: string): Array<[string, string | undefined]> {
  const prose = md.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  const out: Array<[string, string | undefined]> = [];
  for (const m of prose.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    const href = m[1] ?? '';
    if (/^(https?:|mailto:)/.test(href)) continue;
    const [path, anchor] = href.split('#');
    out.push([path ?? '', anchor]);
  }
  return out;
}

const codeBlocks = (md: string) => [...md.matchAll(/```[\s\S]*?```/g)].map((m) => m[0]);

describe('plugin and package manifests', () => {
  const pkg = JSON.parse(read('package.json'));
  const plugin = JSON.parse(read('.claude-plugin/plugin.json'));
  const market = JSON.parse(read('.claude-plugin/marketplace.json'));
  test('versions agree', () => {
    expect(pkg.version).toBe(VERSION);
    expect(plugin.version).toBe(VERSION);
  });
  test('plugin.json', () => {
    expect(plugin.name).toBe('plainvoice');
    expect(plugin.author.name).toBe('Vladyslav Tarasenko');
    expect(plugin.license).toBe('MIT');
    expect(plugin.repository).toBe('https://github.com/vladtarrow/plainvoice');
    expect(Array.isArray(plugin.keywords)).toBe(true);
  });
  test('marketplace.json lists the plugin at the repo root', () => {
    expect(market.name).toMatch(/^[a-z0-9][a-z0-9._-]*$/);
    expect(market.owner.name).toBe('Vladyslav Tarasenko');
    expect(market.plugins).toHaveLength(1);
    expect(market.plugins[0].name).toBe(plugin.name);
    expect(market.plugins[0].source).toBe('./');
  });
  test('the npm bin points at the committed bundle', () => {
    expect(pkg.bin.plainvoice).toBe('dist/plainvoice.mjs');
    expect(read('dist/plainvoice.mjs').startsWith('#!/usr/bin/env node\n')).toBe(true);
  });
});

describe.each(LANGS)('skill plainvoice-%s', (lang) => {
  const dir = `skills/plainvoice-${lang}`;
  const skill = existsSync(join(ROOT, dir, 'SKILL.md')) ? read(`${dir}/SKILL.md`) : '';

  test('has SKILL.md, tells.md, examples.md and the checker bundle', () => {
    for (const f of ['SKILL.md', 'tells.md', 'examples.md', 'scripts/check.mjs']) expect(existsSync(join(ROOT, dir, f))).toBe(true);
  });

  test('frontmatter starts on line 1, name matches the folder, description fits', () => {
    expect(skill.startsWith('---\n')).toBe(true);
    const fm = frontmatter(skill);
    expect(fm.name).toBe(`plainvoice-${lang}`);
    const raw = fm.description ?? '';
    expect(raw.startsWith('"') && raw.endsWith('"')).toBe(true);
    const desc = raw.slice(1, -1);
    expect(desc.includes('"')).toBe(false);
    expect(desc.length).toBeGreaterThan(80);
    expect(desc.length).toBeLessThanOrEqual(1024);
  });

  test('SKILL.md stays under 500 lines', () => {
    expect(skill.split('\n').length).toBeLessThan(500);
  });

  test('tells.md has the eight anchors in order', () => {
    const tells = read(`${dir}/tells.md`);
    const found = [...tells.matchAll(/<a id="([a-z]+)"><\/a>/g)].map((m) => m[1]);
    expect(found).toEqual(ANCHORS);
  });

  test('examples.md has nine pairs', () => {
    const ex = read(`${dir}/examples.md`);
    expect([...ex.matchAll(/^## /gm)].length).toBeGreaterThanOrEqual(9);
  });

  test('tells.md and the checker pack cite the same rule ids', () => {
    const tells = read(`${dir}/tells.md`);
    const cited = new Set<string>([...tells.matchAll(new RegExp(`\`(${lang}\\.[a-z]+\\.[a-z0-9-]+)\``, 'g'))].map((m) => m[1] ?? ""));
    const pack = PACKS.find((p) => p.code === lang)!;
    const ids = new Set(pack.rules.map((r) => r.id));
    const builtIn = (id: string) => /\.(uniform-sentences|uniform-paragraphs|repeated-openers|connector-chain|dash-habit|exclamations|bold-sprinkle|bold-lead-list|emoji-bullets|emoji|title-case)$/.test(id);
    expect([...cited].filter((id) => !ids.has(id) && !builtIn(id))).toEqual([]);
    expect([...ids].filter((id) => !cited.has(id))).toEqual([]);
  });

  test('relative links resolve', () => {
    for (const f of ['SKILL.md', 'tells.md', 'examples.md']) {
      const md = read(`${dir}/${f}`);
      for (const [path, anchor] of links(md)) {
        const target = path ? resolve(ROOT, dir, path) : join(ROOT, dir, f);
        expect(existsSync(target)).toBe(true);
        if (anchor && target.endsWith('tells.md')) expect(readFileSync(target, 'utf8')).toContain(`<a id="${anchor}"></a>`);
      }
    }
  });
});

describe('READMEs', () => {
  const files = Object.keys(READMES);
  test('all seven exist', () => {
    for (const f of files) expect(existsSync(join(ROOT, f))).toBe(true);
  });
  test.each(files)('%s starts with the language switcher', (f) => {
    const first = read(f).split('\n')[0] ?? '';
    expect(first).toContain(`**${READMES[f]}**`);
    for (const [other, label] of Object.entries(READMES)) if (other !== f) expect(first).toContain(`[${label}](${other})`);
  });
  test.each(files)('%s keeps every code block byte-identical to README.md', (f) => {
    expect(codeBlocks(read(f))).toEqual(codeBlocks(read('README.md')));
  });
  test.each(files)('%s has working relative links', (f) => {
    for (const [path] of links(read(f))) if (path) expect(existsSync(resolve(ROOT, dirname(f), path))).toBe(true);
  });
});

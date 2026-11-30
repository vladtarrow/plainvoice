/**
 * Prints the numbers quoted in the README and release notes, measured from the repo itself:
 * rules per language and category, catalogue and example sizes, and fixture scores.
 * Usage: bun run scripts/stats.ts [--json]
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { check } from '../src/engine';
import { PACKS } from '../src/packs/index';
import { CATEGORIES } from '../src/types';

const root = join(import.meta.dir, '..');
const rows = PACKS.map((p) => {
  const byCat = Object.fromEntries(CATEGORIES.map((c) => [c, p.rules.filter((r) => r.category === c).length]));
  const dir = join(root, 'skills', `plainvoice-${p.code}`);
  const lines = (f: string) => (existsSync(join(dir, f)) ? readFileSync(join(dir, f), 'utf8').split('\n').length : 0);
  const tells = existsSync(join(dir, 'tells.md')) ? readFileSync(join(dir, 'tells.md'), 'utf8') : '';
  const fixture = (name: string) => {
    const f = join(root, 'test', 'fixtures', p.code, name);
    return existsSync(f) ? check(readFileSync(f, 'utf8'), p).score : null;
  };
  return {
    lang: p.code,
    rules: p.rules.length,
    checks: Object.keys(p.checks).length,
    byCategory: byCat,
    tellsEntries: [...tells.matchAll(/^### /gm)].length,
    skillLines: lines('SKILL.md'),
    tellsLines: lines('tells.md'),
    examplesLines: lines('examples.md'),
    aiFixtureScore: fixture('ai.md'),
    humanFixtureScore: fixture('human.md'),
  };
});
const total = rows.reduce((a, r) => a + r.rules, 0);
if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ totalRules: total, languages: rows }, null, 2));
} else {
  console.log('lang rules checks entries SKILL tells examples ai human');
  for (const r of rows) {
    console.log(
      [r.lang, r.rules, r.checks, r.tellsEntries, r.skillLines, r.tellsLines, r.examplesLines, r.aiFixtureScore ?? '-', r.humanFixtureScore ?? '-']
        .map(String)
        .join('\t'),
    );
  }
  console.log(`total pattern and mix rules: ${total}`);
}

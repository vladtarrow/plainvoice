import { describe, expect, test } from 'bun:test';
import { detectLanguage } from '../src/detect';
import { check, isActive, score } from '../src/engine';
import { parse, position } from '../src/markdown';
import { PACKS } from '../src/packs/index';
import { cjk, countUnits, cv, splitSentences, words } from '../src/text';
import type { Finding, LanguagePack } from '../src/types';

const testPack = (extra: Partial<LanguagePack> = {}): LanguagePack => ({
  code: 'xx',
  name: 'Test',
  englishName: 'Test',
  variants: ['xx-A', 'xx-B'],
  detect: { stopwords: ['the'] },
  rules: [],
  checks: {},
  ...extra,
});

describe('markdown masking', () => {
  test('keeps offsets and line numbers', () => {
    const src = 'one\ntwo\r\nthree';
    const doc = parse(src);
    expect(doc.source).toBe('one\ntwo\nthree');
    expect(doc.masked.length).toBe(doc.source.length);
    expect(doc.plain.length).toBe(doc.source.length);
    expect(position(doc, doc.source.indexOf('three'))).toEqual({ line: 3, column: 1 });
  });

  test('blanks front matter, fenced code and inline code', () => {
    const src = '---\ntitle: delve\n---\nText `delve` here.\n\n```\ndelve\n```\n~~~js\ndelve\n~~~\nEnd.';
    const doc = parse(src);
    expect(doc.masked.includes('delve')).toBe(false);
    expect(doc.masked).toContain('Text');
    expect(doc.masked).toContain('End.');
  });

  test('blanks URLs, e-mail addresses, link targets and HTML', () => {
    const src = 'See [the guide](https://example.com/delve "delve") or <b>mail</b> me@delve.dev, www.delve.io and https://delve.org/x.';
    const doc = parse(src);
    expect(doc.masked.toLowerCase().includes('delve')).toBe(false);
    expect(doc.masked).toContain('[the guide]');
    expect(doc.masked).toContain('mail');
  });

  test('honours plainvoice-disable directives', () => {
    const src = 'a delve\n<!-- plainvoice-disable -->\nb delve\n<!-- plainvoice-enable -->\nc delve\n<!-- plainvoice-disable-next-line -->\nd delve\ne delve';
    const doc = parse(src);
    const lines = doc.masked.split('\n');
    expect(lines[0]).toContain('delve');
    expect(lines[2]).not.toContain('delve');
    expect(lines[4]).toContain('delve');
    expect(lines[6]).not.toContain('delve');
    expect(lines[7]).toContain('delve');
  });

  test('classifies blocks and joins wrapped lines', () => {
    const src = '# Title\n\nFirst line\nsecond line.\n\n- item one\n  continued\n- item two\n\n> quoted\n> text\n\n| a | b |\n|---|---|\n| 1 | 2 |';
    const doc = parse(src);
    expect(doc.blocks.map((b) => b.kind)).toEqual(['heading', 'paragraph', 'list', 'list', 'quote', 'table']);
    expect(doc.blocks[1]?.text).toBe('First line second line.');
    expect(doc.blocks[2]?.text).toContain('item one   continued');
    expect(doc.blocks[4]?.text.trim()).toBe('quoted   text');
  });

  test('setext headings, tables and an unclosed disable region', () => {
    const doc = parse('Title\n=====\n\nIntro text.\n\n| a | b |\n|---|---|\n| delve | x |\n\n<!-- plainvoice-disable -->\nrest delve');
    expect(doc.blocks.map((b) => b.kind)).toEqual(['heading', 'paragraph', 'table']);
    expect(doc.masked.split('\n')[10]).not.toContain('delve');
  });

  test('CRLF and BOM input give the same findings and positions as LF', () => {
    const lf = 'First line.\nWe delve into it.\n';
    const crlf = `﻿${lf.replace(/\n/g, '\r\n')}`;
    const pos = (t: string) => check(t, PACKS[0]!).findings.map((f) => [f.rule, f.line, f.column]);
    expect(pos(crlf)).toEqual(pos(lf));
    expect(pos(lf)).toContainEqual(['en.phrases.delve', 2, 4]);
  });

  test('tables do not count towards length or rhythm', () => {
    const table = '| one two three | four five six |\n|---|---|\n| seven eight nine | ten eleven twelve |';
    expect(check(table, PACKS[0]!).units).toBe(0);
  });

  test('blanks emphasis markers in the plain view only', () => {
    const doc = parse('It is **really** _odd_ but snake_case stays.');
    expect(doc.masked).toContain('**really**');
    expect(doc.plain).toContain('  really  ');
    expect(doc.plain).toContain('snake_case');
  });
});

describe('text helpers', () => {
  test('words() uses Unicode word boundaries', () => {
    const re = new RegExp(words(['más allá', 'über']).source, 'giu');
    expect('Y Más allá del río'.match(re)?.length).toBe(1);
    expect('demás allá'.match(re)).toBeNull();
    expect('Darüber'.match(re)).toBeNull();
    expect('über alles'.match(re)?.length).toBe(1);
  });

  test('words() mini-syntax: wildcard, gap, apostrophes, hyphens, line breaks', () => {
    const t = (phrase: string, text: string) => new RegExp(words(phrase).source, 'iu').test(text);
    expect(t('delv*', 'They are delving deeper')).toBe(true);
    expect(t('not only … but also', 'not only fast but also cheap')).toBe(true);
    expect(t('not only … but also', 'not only fast. But also')).toBe(false);
    expect(t("it's worth", 'It’s worth it')).toBe(true);
    expect(t('state-of-the-art', 'state‑of‑the‑art')).toBe(true);
    expect(t('plays a role', 'plays a\nrole')).toBe(true);
  });

  test('words({ start: true }) only matches at sentence starts', () => {
    const re = new RegExp(words(['moreover'], { start: true }).source, 'gimu');
    expect('Moreover, x. And moreover y. ¿Moreover? - moreover z\n- Moreover again'.match(re)?.length).toBe(3);
  });

  test('cjk() matches without word boundaries', () => {
    const re = new RegExp(cjk(['值得注意的是', '不仅…而且']).source, 'gu');
    expect('总之，值得注意的是这一点。它不仅快而且便宜。'.match(re)?.length).toBe(2);
  });

  test('countUnits counts words and CJK characters', () => {
    expect(countUnits("It's a well-known fact, isn't it?")).toBe(6);
    expect(countUnits('这是一个测试句子', 'cjk')).toBe(5);
  });

  test('splitSentences handles abbreviations, quotes, CJK and Spanish marks', () => {
    const s = (t: string, abbr: string[] = []) => splitSentences(t, 0, abbr).map((x) => x.text);
    expect(s('Dr. Smith arrived, e.g. at noon. Then he left! Did he? Yes.')).toEqual(['Dr. Smith arrived, e.g. at noon.', 'Then he left!', 'Did he?', 'Yes.']);
    expect(s('He said “stop.” Then nothing.')).toEqual(['He said “stop.”', 'Then nothing.']);
    expect(s('第一句。第二句！第三句？')).toEqual(['第一句。', '第二句！', '第三句？']);
    expect(s('¿Vienes? ¡Claro! Vale.')).toEqual(['¿Vienes?', '¡Claro!', 'Vale.']);
    expect(s('Version 2.5 is out. Get it.')).toEqual(['Version 2.5 is out.', 'Get it.']);
  });

  test('cv', () => {
    expect(cv([10, 10, 10])).toBe(0);
    expect(cv([1, 9])).toBeCloseTo(0.8, 5);
  });
});

describe('rules', () => {
  test('pattern rules report positions and respect minCount', () => {
    const p = testPack({
      rules: [
        { id: 'xx.phrases.a', category: 'phrases', weight: 2, message: 'm {match}', patterns: [words('alpha')] },
        { id: 'xx.phrases.b', category: 'phrases', weight: 1, minCount: 2, message: 'm', patterns: [words('beta')] },
      ],
    });
    const r = check('one alpha\nbeta here', p);
    expect(r.findings.map((f) => [f.rule, f.line, f.column, f.text, f.message])).toEqual([['xx.phrases.a', 1, 5, 'alpha', 'm alpha']]);
    expect(check('beta and beta', p).findings.length).toBe(2);
  });

  test('variant-restricted rules run only for their variants', () => {
    const p = testPack({ rules: [{ id: 'xx.quotes.a', category: 'quotes', weight: 1, message: 'm', variants: ['xx-B'], patterns: [words('alpha')] }] });
    expect(check('alpha', p).findings.length).toBe(0);
    expect(check('alpha', p, { variant: 'xx-A' }).findings.length).toBe(0);
    expect(check('alpha', p, { variant: 'xx-B' }).findings.length).toBe(1);
    expect(check('alpha', { ...p, defaultVariant: 'xx-B' }).findings.length).toBe(1);
    expect(isActive({ exceptVariants: ['xx-A'] }, 'xx-a')).toBe(false);
  });

  test('mix rules flag the minority side, or every side the variant does not expect', () => {
    const p = testPack({
      rules: [
        {
          kind: 'mix',
          id: 'xx.variants.mix',
          category: 'variants',
          weight: 2,
          message: '{side} vs {other}',
          sides: [
            { label: 'A', variants: ['xx-A'], patterns: [words('apple')] },
            { label: 'B', variants: ['xx-B'], patterns: [words('banana')] },
          ],
        },
      ],
    });
    const msgs = (t: string, v?: string) => check(t, p, { variant: v }).findings.map((f) => `${f.text}:${f.message}`);
    expect(msgs('apple apple banana')).toEqual(['banana:B vs A']);
    expect(msgs('apple apple')).toEqual([]);
    expect(msgs('apple apple', 'xx-B')).toEqual(['apple:A vs B', 'apple:A vs B']);
    expect(msgs('banana apple')).toEqual(['apple:A vs B']);
  });

  test('code and URLs never produce findings', () => {
    const r = check('Use `delve` or see https://x.dev/delve.\n\n```\ndelve\n```', PACKS[0]!);
    expect(r.findings.filter((f: Finding) => f.rule === 'en.phrases.delve')).toEqual([]);
  });
});

describe('score', () => {
  const f = (rule: string, weight: 1 | 2 | 3): Finding => ({ rule, weight, category: 'phrases', line: 1, column: 1, length: 1, text: '', message: '' });
  test('100 without findings and lower with more', () => {
    expect(score([], 200)).toBe(100);
    const one = score([f('a', 2)], 200);
    const two = score([f('a', 2), f('b', 3)], 200);
    expect(one).toBeLessThan(100);
    expect(two).toBeLessThan(one);
  });
  test('repeats of one rule are capped', () => {
    const many = Array.from({ length: 20 }, () => f('a', 1));
    expect(score(many, 200)).toBe(score(many.slice(0, 3), 200));
  });
  test('density, not length, drives the score', () => {
    expect(score([f('a', 2)], 1000)).toBeGreaterThan(score([f('a', 2)], 100));
  });
});

describe('language detection', () => {
  const samples: Record<string, string> = {
    en: 'The team shipped the new release on Friday, and most of the bugs that users reported were fixed before the weekend.',
    zh: '我们在周五发布了新版本，用户反馈的大部分问题都在周末前修复了。',
    es: 'El equipo publicó la nueva versión el viernes y la mayoría de los errores que reportaron los usuarios se corrigieron antes del fin de semana.',
    de: 'Das Team hat die neue Version am Freitag veröffentlicht, und die meisten Fehler, die Nutzer gemeldet hatten, wurden vor dem Wochenende behoben.',
    fr: "L'équipe a publié la nouvelle version vendredi, et la plupart des bugs signalés par les utilisateurs ont été corrigés avant le week-end.",
    it: "Il team ha pubblicato la nuova versione venerdì e la maggior parte dei bug segnalati dagli utenti è stata corretta prima del fine settimana.",
    pt: 'A equipe publicou a nova versão na sexta-feira, e a maioria dos erros que os usuários relataram foi corrigida antes do fim de semana.',
  };
  for (const [code, text] of Object.entries(samples)) {
    test(`detects ${code}`, () => {
      const d = detectLanguage(text, PACKS);
      expect(d.code).toBe(code);
    });
  }
  test('ignores code when detecting', () => {
    const d = detectLanguage(`${samples.es}\n\n\`\`\`\nthe the the the the the the the the the\n\`\`\``, PACKS);
    expect(d.code).toBe('es');
  });
});

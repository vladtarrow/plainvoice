import { parse, position, type Block, type Doc } from './markdown';
import { countUnits, cv, firstWord, splitSentences, type Span } from './text';
import {
  CATEGORIES,
  type Category,
  type Finding,
  type LanguagePack,
  type MixRule,
  type PatternRule,
  type Report,
  type Rule,
  type ScoreLabel,
  type Weight,
} from './types';

export interface CheckResult extends Omit<Report, 'file' | 'detected'> {}

interface Hit {
  start: number;
  end: number;
  text: string;
  /** Block-level findings point at a paragraph; quoting it would only repeat the line. */
  noQuote?: boolean;
}

const PROSE_BLOCKS = new Set(['paragraph', 'list', 'quote']);

/** Adds the g, m and u flags a rule pattern needs. */
export function compile(re: RegExp): RegExp {
  const flags = new Set(re.flags.split(''));
  flags.add('g');
  flags.add('m');
  flags.add('u');
  flags.delete('y');
  return new RegExp(re.source, [...flags].join(''));
}

const compiled = new WeakMap<RegExp, RegExp>();
function cached(re: RegExp): RegExp {
  let c = compiled.get(re);
  if (!c) {
    c = compile(re);
    compiled.set(re, c);
  }
  c.lastIndex = 0;
  return c;
}

function findAll(text: string, re: RegExp): Hit[] {
  const out: Hit[] = [];
  const c = cached(re);
  let m: RegExpExecArray | null;
  while ((m = c.exec(text))) {
    if (m[0].length === 0) {
      c.lastIndex++;
      continue;
    }
    if (m[0].trim() === '') continue;
    out.push({ start: m.index, end: m.index + m[0].length, text: m[0] });
  }
  return out;
}

/** Hits of several patterns, without duplicates or overlaps, in document order. */
function hitsOf(text: string, patterns: RegExp[]): Hit[] {
  const all = patterns.flatMap((p) => findAll(text, p)).sort((a, b) => a.start - b.start || b.end - a.end);
  const out: Hit[] = [];
  let lastEnd = -1;
  for (const h of all) {
    if (h.start < lastEnd) continue;
    out.push(h);
    lastEnd = h.end;
  }
  return out;
}

export function isActive(rule: { variants?: string[]; exceptVariants?: string[] }, variant: string | undefined): boolean {
  const v = variant?.toLowerCase();
  if (rule.exceptVariants && v && rule.exceptVariants.some((x) => x.toLowerCase() === v)) return false;
  if (!rule.variants || rule.variants.length === 0) return true;
  if (!v) return false;
  return rule.variants.some((x) => x.toLowerCase() === v);
}

function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (all, key: string) => (key in values ? String(values[key]) : all));
}

function shorten(s: string): string {
  const t = s.replace(/\s+/g, ' ').trim();
  return t.length > 80 ? `${t.slice(0, 77)}...` : t;
}

class Collector {
  findings: Finding[] = [];
  constructor(private doc: Doc) {}
  add(rule: { id: string; category: Category; weight: Weight }, hit: Hit, message: string): void {
    const pos = position(this.doc, hit.start);
    this.findings.push({
      rule: rule.id,
      category: rule.category,
      weight: rule.weight,
      line: pos.line,
      column: pos.column,
      length: hit.end - hit.start,
      text: hit.noQuote ? '' : shorten(this.doc.source.slice(hit.start, hit.end)),
      message,
    });
  }
}

function runPattern(rule: PatternRule, doc: Doc, units: number, out: Collector): void {
  const hits = hitsOf(doc.plain, rule.patterns);
  if (hits.length < (rule.minCount ?? 1)) return;
  if (rule.per100 && (hits.length / Math.max(units, 60)) * 100 < rule.per100) return;
  for (const h of hits) out.add(rule, h, fill(rule.message, { match: shorten(h.text), count: hits.length }));
}

function runMix(rule: MixRule, doc: Doc, variant: string | undefined, out: Collector): void {
  const sides = rule.sides.map((s) => ({ side: s, hits: hitsOf(doc.plain, s.patterns) }));
  const v = variant?.toLowerCase();
  const expected = v ? sides.find((s) => s.side.variants?.some((x) => x.toLowerCase() === v)) : undefined;
  let keep: (typeof sides)[number] | undefined = expected;
  if (!keep) {
    const present = sides.filter((s) => s.hits.length > 0);
    if (present.length < 2) return;
    // The side used most wins; on a tie, the one that appears first.
    keep = present.reduce((best, s) => {
      if (s.hits.length > best.hits.length) return s;
      if (s.hits.length === best.hits.length && (s.hits[0]?.start ?? 0) < (best.hits[0]?.start ?? 0)) return s;
      return best;
    });
  }
  for (const s of sides) {
    if (s === keep) continue;
    for (const h of s.hits) {
      out.add(rule, h, fill(rule.message, { match: shorten(h.text), side: s.side.label, other: keep.side.label, count: s.hits.length }));
    }
  }
}

interface Paragraph {
  block: Block;
  sentences: Span[];
  lengths: number[];
}

function paragraphs(doc: Doc, pack: LanguagePack): Paragraph[] {
  return doc.blocks
    .filter((b) => b.kind === 'paragraph')
    .map((block) => {
      const sentences = splitSentences(block.text, block.start, pack.abbreviations);
      return { block, sentences, lengths: sentences.map((s) => countUnits(s.text, pack.units)) };
    });
}

function blockHit(doc: Doc, b: Block): Hit {
  const firstLineEnd = doc.source.indexOf('\n', b.start);
  const end = firstLineEnd < 0 || firstLineEnd > b.end ? b.end : firstLineEnd;
  return { start: b.start + (doc.source.slice(b.start, end).length - doc.source.slice(b.start, end).trimStart().length), end, text: '', noQuote: true };
}

function runChecks(doc: Doc, pack: LanguagePack, units: number, out: Collector): void {
  const c = pack.checks;
  const id = (cat: Category, slug: string) => `${pack.code}.${cat}.${slug}`;
  const paras = paragraphs(doc, pack);

  if (c.rhythm) {
    const rule = { id: id('rhythm', 'uniform-sentences'), category: 'rhythm' as const, weight: 2 as Weight };
    const minS = c.rhythm.minSentences ?? 4;
    const maxCv = c.rhythm.maxCv ?? 0.25;
    for (const p of paras) {
      const lens = p.lengths.filter((n) => n > 0);
      if (lens.length < minS) continue;
      if (cv(lens) < maxCv) {
        out.add(rule, blockHit(doc, p.block), fill(c.rhythm.message, { count: lens.length, min: Math.min(...lens), max: Math.max(...lens) }));
      }
    }
  }

  if (c.paragraphs) {
    const rule = { id: id('rhythm', 'uniform-paragraphs'), category: 'rhythm' as const, weight: 1 as Weight };
    const minP = c.paragraphs.minParagraphs ?? 4;
    const maxCv = c.paragraphs.maxCv ?? 0.12;
    const multi = paras.filter((p) => p.sentences.length >= 2);
    for (let i = 0; i + minP <= multi.length; ) {
      const run = multi.slice(i, i + minP);
      const sizes = run.map((p) => p.lengths.reduce((a, b) => a + b, 0));
      if (cv(sizes) < maxCv) {
        let j = i + minP;
        while (j < multi.length) {
          const next = [...sizes, multi[j]!.lengths.reduce((a, b) => a + b, 0)];
          if (cv(next) >= maxCv) break;
          sizes.push(next[next.length - 1]!);
          j++;
        }
        out.add(rule, blockHit(doc, run[0]!.block), fill(c.paragraphs.message, { count: j - i }));
        i = j;
      } else i++;
    }
  }

  if (c.openers) {
    const rule = { id: id('rhythm', 'repeated-openers'), category: 'rhythm' as const, weight: 2 as Weight };
    const need = c.openers.run ?? 3;
    for (const p of paras) {
      let runStart = 0;
      for (let i = 1; i <= p.sentences.length; i++) {
        const same = i < p.sentences.length && firstWord(p.sentences[i]!.text) !== '' && firstWord(p.sentences[i]!.text) === firstWord(p.sentences[runStart]!.text);
        if (same) continue;
        const len = i - runStart;
        if (len >= need) {
          const s = p.sentences[runStart]!;
          const word = firstWord(s.text);
          out.add(rule, { start: s.start, end: s.start + word.length, text: word }, fill(c.openers.message, { count: len, word }));
        }
        runStart = i;
      }
    }
  }

  if (c.transitions) {
    const rule = { id: id('rhythm', 'connector-chain'), category: 'rhythm' as const, weight: 2 as Weight };
    const minS = c.transitions.minSentences ?? 3;
    const share = c.transitions.minShare ?? 0.5;
    const re = new RegExp(`^[\\s¿¡«“"„(]*(?:${c.transitions.words.source})`, c.transitions.words.flags.replace(/[gmy]/g, '') + (c.transitions.words.flags.includes('u') ? '' : 'u'));
    for (const p of paras) {
      if (p.sentences.length < minS) continue;
      const opened = p.sentences.map((s) => s.text.match(re)?.[0]?.trim()).filter((x): x is string => Boolean(x));
      if (opened.length >= 2 && opened.length / p.sentences.length >= share) {
        out.add(rule, blockHit(doc, p.block), fill(c.transitions.message, { count: opened.length, total: p.sentences.length, list: [...new Set(opened)].join(', ') }));
      }
    }
  }

  const proseText = (b: Block) => PROSE_BLOCKS.has(b.kind) || b.kind === 'heading';
  const proseHits = (re: RegExp) => doc.blocks.filter(proseText).flatMap((b) => findAll(b.text, re).map((h) => ({ ...h, start: h.start + b.start, end: h.end + b.start })));

  if (c.dashes) {
    const rule = { id: id('punctuation', 'dash-habit'), category: 'punctuation' as const, weight: 1 as Weight };
    const hits = proseHits(c.dashes.pattern);
    const per100 = (hits.length / Math.max(units, 1)) * 100;
    if (hits.length >= (c.dashes.minCount ?? 3) && per100 >= (c.dashes.per100 ?? 1)) {
      for (const h of hits) out.add(rule, h, fill(c.dashes.message, { count: hits.length, units }));
    }
  }

  if (c.exclamations) {
    const rule = { id: id('punctuation', 'exclamations'), category: 'punctuation' as const, weight: 1 as Weight };
    const hits = proseHits(c.exclamations.pattern ?? /[!！]+/);
    const per100 = (hits.length / Math.max(units, 1)) * 100;
    if (hits.length >= (c.exclamations.minCount ?? 3) && per100 >= (c.exclamations.per100 ?? 1)) {
      for (const h of hits) out.add(rule, h, fill(c.exclamations.message, { count: hits.length, units }));
    }
  }

  if (c.bold) {
    const rule = { id: id('formatting', 'bold-sprinkle'), category: 'formatting' as const, weight: 1 as Weight };
    const hits = doc.blocks
      .filter((b) => PROSE_BLOCKS.has(b.kind))
      .flatMap((b) => findAll(doc.masked.slice(b.start, b.end), /\*\*(?=\S)[^*\n]+?\*\*|__(?=\S)[^_\n]+?__/).map((h) => ({ ...h, start: h.start + b.start, end: h.end + b.start })));
    const per100 = (hits.length / Math.max(units, 1)) * 100;
    if (hits.length >= (c.bold.minCount ?? 4) && per100 >= (c.bold.per100 ?? 1.5)) {
      for (const h of hits) out.add(rule, h, fill(c.bold.message, { count: hits.length, units }));
    }
  }

  if (c.boldLead) {
    const rule = { id: id('formatting', 'bold-lead-list'), category: 'formatting' as const, weight: 1 as Weight };
    const need = c.boldLead.run ?? 3;
    const lists = doc.blocks.filter((b) => b.kind === 'list');
    const isLead = (b: Block) => /^[ \t]*(?:[-*+]|\d{1,9}[.)])[ \t]+(?:\*\*|__)[^*_\n]{1,60}(?:\*\*|__)/.test(doc.masked.slice(b.start, b.end));
    let run: Block[] = [];
    const flush = () => {
      if (run.length >= need) out.add(rule, blockHit(doc, run[0]!), fill(c.boldLead!.message, { count: run.length }));
      run = [];
    };
    for (let i = 0; i < lists.length; i++) {
      const b = lists[i]!;
      const prev = run[run.length - 1];
      const adjacent = prev && doc.kinds.slice(prev.endLine + 1, b.startLine).every((k) => k === 'blank');
      if (isLead(b)) {
        if (prev && !adjacent) flush();
        run.push(b);
      } else flush();
    }
    flush();
  }

  if (c.emoji) {
    const bullets = { id: id('formatting', 'emoji-bullets'), category: 'formatting' as const, weight: 2 as Weight };
    const loose = { id: id('formatting', 'emoji'), category: 'formatting' as const, weight: 1 as Weight };
    const EMOJI = /\p{Emoji_Presentation}|\p{Extended_Pictographic}️/u;
    const lead = new RegExp(`^[ \\t>]*(?:(?:[-*+]|\\d{1,3}[.)])[ \\t]+)?(?:#{1,6}[ \\t]+)?(?:${EMOJI.source})`, 'u');
    const others: Hit[] = [];
    for (const b of doc.blocks) {
      if (b.kind === 'table') continue;
      for (let ln = b.startLine; ln <= b.endLine; ln++) {
        const ls = doc.lineStarts[ln] ?? 0;
        const line = doc.masked.slice(ls, doc.source.indexOf('\n', ls) < 0 ? doc.source.length : doc.source.indexOf('\n', ls));
        const m = (b.kind === 'heading' || b.kind === 'list') && ln === b.startLine ? line.match(lead) : null;
        let skipUntil = -1;
        if (m) {
          const e = m[0].length;
          const s = e - (m[0].match(new RegExp(`(?:${EMOJI.source})$`, 'u'))?.[0].length ?? 1);
          out.add(bullets, { start: ls + s, end: ls + e, text: '' }, c.emoji.message);
          skipUntil = e;
        }
        for (const h of findAll(line, EMOJI)) if (h.start >= skipUntil) others.push({ ...h, start: h.start + ls, end: h.end + ls });
      }
    }
    if (others.length >= 3) for (const h of others) out.add(loose, h, c.emoji.message);
  }

  if (c.titleCase) {
    const rule = { id: id('formatting', 'title-case'), category: 'formatting' as const, weight: 2 as Weight };
    const small = new Set(c.titleCase.smallWords.map((w) => w.toLowerCase()));
    for (const b of doc.blocks) {
      if (b.kind !== 'heading') continue;
      const text = b.text.replace(/^[ \t]*#{1,6}[ \t]*/, '').replace(/[ \t]#+[ \t]*$/, '');
      const segment = text.split(/[:：–—]\s/u)[0] ?? text;
      const tokens = segment.split(/\s+/u).map((w) => w.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '')).filter(Boolean);
      const rest = tokens.slice(1).filter((w) => !/\p{N}/u.test(w) && !(w.length > 1 && w === w.toUpperCase()));
      if (rest.length < 2) continue;
      const isCap = (w: string) => /^\p{Lu}/u.test(w);
      const capSmall = rest.filter((w) => small.has(w.toLowerCase()) && isCap(w)).length;
      const long = rest.filter((w) => w.length >= 4 && !small.has(w.toLowerCase()));
      const capRatio = long.length ? long.filter(isCap).length / long.length : 0;
      let flagged: boolean;
      if (c.titleCase.contentRatio === undefined) flagged = capSmall >= 1 && tokens.length >= 3;
      else flagged = (capSmall >= 1 && capRatio >= 0.5) || (long.length >= 3 && capRatio >= c.titleCase.contentRatio);
      if (flagged) out.add(rule, blockHit(doc, b), c.titleCase.message);
    }
  }
}

export function scoreLabel(score: number): ScoreLabel {
  if (score >= 85) return 'reads human';
  if (score >= 65) return 'a few tells';
  if (score >= 40) return 'noticeably machine-like';
  return 'heavy AI tells';
}

/**
 * 0–100. Each rule counts at most a few times (more in long texts), weighted 1–3;
 * the total is taken per 100 words and mapped through exp(-x/K).
 */
export const SCORE_K = 8;
export function score(findings: Finding[], units: number): number {
  const cap = Math.max(3, Math.ceil(units / 250));
  const perRule = new Map<string, { weight: number; count: number }>();
  for (const f of findings) {
    const r = perRule.get(f.rule) ?? { weight: f.weight, count: 0 };
    r.count++;
    perRule.set(f.rule, r);
  }
  let penalty = 0;
  for (const r of perRule.values()) penalty += r.weight * Math.min(r.count, cap);
  const density = (penalty / Math.max(units, 60)) * 100;
  return Math.round(100 * Math.exp(-density / SCORE_K));
}

export function check(text: string, pack: LanguagePack, opts: { variant?: string; minWeight?: number } = {}): CheckResult {
  const doc = parse(text);
  const variant = opts.variant ?? pack.defaultVariant;
  const proseBlocks = doc.blocks.filter((b) => b.kind !== 'table');
  const units = countUnits(proseBlocks.map((b) => b.text).join('\n'), pack.units);
  const out = new Collector(doc);

  for (const rule of pack.rules as Rule[]) {
    if (!isActive(rule, variant)) continue;
    if (rule.kind === 'mix') runMix(rule, doc, variant, out);
    else runPattern(rule, doc, units, out);
  }
  runChecks(doc, pack, units, out);

  const all = out.findings.sort((a, b) => a.line - b.line || a.column - b.column || a.rule.localeCompare(b.rule));
  const byCategory = Object.fromEntries(CATEGORIES.map((c) => [c, 0])) as Record<Category, number>;
  for (const f of all) byCategory[f.category]++;
  const s = score(all, units);
  const shown = opts.minWeight ? all.filter((f) => f.weight >= (opts.minWeight ?? 1)) : all;
  return { lang: pack.code, variant, units, findings: shown, score: s, label: scoreLabel(s), byCategory };
}

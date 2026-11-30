/**
 * Unicode-aware helpers for writing rules. JavaScript's `\b` only knows ASCII letters,
 * so `\bmás\b` fails; these helpers use \p{L} boundaries instead.
 */

const LETTER = '\\p{L}\\p{M}\\p{N}_';
/** Not preceded by a letter, digit or underscore. */
export const B = `(?<![${LETTER}])`;
/** Not followed by a letter, digit or underscore. */
export const E = `(?![${LETTER}])`;

/**
 * Sentence start: the start of a block (after optional list, heading or quote markers),
 * or after sentence-final punctuation and space. Optional opening marks (¿ ¡ « “ „ ( …) may follow.
 */
const OPENING = '[¿¡«“„‚‘"\'(\\[]?';
export const START =
  '(?<=^[ \\t>]*(?:(?:[-*+]|\\d{1,3}[.)])[ \\t]+)?(?:#{1,6}[ \\t]+)?|[.!?…:;]["\'»”’)\\]]*\\s+|[。！？：；]\\s*)' + OPENING;

/**
 * `START` followed by `body`, with a cheap lookahead first so the sentence-start lookbehind
 * only runs where the body can match. `body` is a regex source.
 */
export function atStart(body: string, flags = 'u'): RegExp {
  return new RegExp(`(?=${OPENING}(?:${body}))${START}(?:${body})`, flags);
}

const GAP = "[^.!?;\\n。！？；]{1,80}?";
const CJK_GAP = '[^。！？；\\n]{1,40}?';

function escape(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Turns one phrase of the mini-syntax into a regex source. */
function phraseSource(p: string): string {
  let out = '';
  const tokens = p.trim().split(/(\s+|…|\*|'|’|-)/u).filter((t) => t !== '');
  for (const t of tokens) {
    if (/^\s+$/u.test(t)) out += '\\s+';
    else if (t === '…') out += GAP;
    else if (t === '*') out += `[${LETTER}]*`;
    else if (t === "'" || t === '’') out += "['’]";
    else if (t === '-') out += '[-‐‑]';
    else out += escape(t);
  }
  return out;
}

export interface WordsOptions {
  /** Match case exactly (default: case-insensitive). */
  case?: boolean;
  /** Only at the start of a sentence. */
  start?: boolean;
}

/**
 * Builds a regex from plain phrases. Mini-syntax inside a phrase:
 * - spaces match any run of whitespace (including a line break inside a paragraph);
 * - `*` at the end of a word matches the rest of the word (`delv*` → delve, delves, delving);
 * - `…` matches a short gap inside the same sentence (`not only … but also`);
 * - `'` matches ' or ’, and `-` matches the hyphen variants.
 * Phrases are bounded by Unicode word boundaries.
 */
export function words(list: string | string[], opts: WordsOptions = {}): RegExp {
  const phrases = (Array.isArray(list) ? list : [list]).map(phraseSource);
  // Longer alternatives first, so "in conclusion," wins over "in conclusion".
  phrases.sort((a, b) => b.length - a.length);
  const body = `(?:${phrases.join('|')})`;
  // A phrase ending in an elision apostrophe (Italian "all'", French "qu'") runs straight into the next word.
  const src = (opts.start ? `(?=${OPENING}${body})${START}` : B) + body + `(?:(?<=['’])|${E})`;
  return new RegExp(src, opts.case ? 'u' : 'iu');
}

/**
 * For Chinese and other scripts without spaces: plain alternation, no word boundaries.
 * `…` matches a short gap inside the same sentence.
 */
export function cjk(list: string | string[], opts: { start?: boolean } = {}): RegExp {
  const phrases = (Array.isArray(list) ? list : [list]).map((p) =>
    p
      .split('…')
      .map((part) => escape(part))
      .join(CJK_GAP),
  );
  phrases.sort((a, b) => b.length - a.length);
  const startSrc = '(?<=^[ \\t>]*(?:(?:[-*+]|\\d{1,3}[.)、])[ \\t]*)?(?:#{1,6}[ \\t]+)?|[。！？；：]\\s*|[.!?]\\s+)';
  return new RegExp((opts.start ? startSrc : '') + `(?:${phrases.join('|')})`, 'u');
}

const HAN = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu;
const WORD = /[\p{L}\p{N}][\p{L}\p{M}\p{N}'’\-]*/gu;

/** Whitespace words; Han characters count as one word per 1.6 characters. */
export function countUnits(text: string, mode: 'words' | 'cjk' = 'words'): number {
  if (mode === 'cjk') {
    const han = (text.match(HAN) || []).length;
    const rest = text.replace(HAN, ' ');
    const latin = (rest.match(WORD) || []).length;
    return Math.round(han / 1.6 + latin);
  }
  return (text.match(WORD) || []).length;
}

export interface Span {
  start: number;
  end: number;
  text: string;
}

const GENERIC_ABBR = [
  'e.g', 'i.e', 'etc', 'vs', 'cf', 'dr', 'mr', 'mrs', 'ms', 'st', 'no', 'nr', 'p', 'pp', 'ca', 'approx', 'fig', 'vol',
];

/**
 * Splits a block of prose into sentences with offsets relative to `base`.
 * Latin scripts end a sentence at . ! ? … followed by space and a capital, digit or opening mark;
 * CJK text ends one at 。！？.
 */
export function splitSentences(text: string, base = 0, abbreviations: string[] = []): Span[] {
  const abbr = new Set([...GENERIC_ABBR, ...abbreviations].map((a) => a.toLowerCase()));
  const out: Span[] = [];
  let start = 0;
  const push = (end: number) => {
    const raw = text.slice(start, end);
    const lead = raw.length - raw.trimStart().length;
    const t = raw.trim();
    if (t) out.push({ start: base + start + lead, end: base + start + lead + t.length, text: t });
    start = end;
  };
  const re = /([。！？]+[”’」』）)]*)|([.!?…]+["'»”’)\]]*)(?=\s|$)/gu;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const end = m.index + m[0].length;
    if (m[1]) {
      push(end);
      continue;
    }
    const punct = m[2] ?? '';
    const after = text.slice(end);
    const next = after.match(/^\s+(\S)/u);
    if (!next) {
      if (after.trim() === '') push(end);
      continue;
    }
    const nextChar = next[1] ?? '';
    if (punct.startsWith('.') && !punct.startsWith('...')) {
      const before = text.slice(Math.max(0, m.index - 12), m.index);
      const word = (before.match(/([\p{L}.]+)$/u)?.[1] ?? '').toLowerCase();
      if (word.length === 1 || abbr.has(word)) continue;
      if (/^\p{Ll}/u.test(nextChar)) continue;
    } else if (/^\p{Ll}/u.test(nextChar) && !/[!?]/u.test(punct)) {
      continue;
    }
    push(end);
  }
  push(text.length);
  return out;
}

/** Population coefficient of variation. */
export function cv(values: number[]): number {
  if (values.length === 0) return 0;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  if (mean === 0) return 0;
  const variance = values.reduce((a, b) => a + (b - mean) ** 2, 0) / values.length;
  return Math.sqrt(variance) / mean;
}

/** First word of a sentence, lowercased, for the repeated-openers check. */
export function firstWord(sentence: string): string {
  const s = sentence.replace(/^[^\p{L}\p{N}]+/u, '');
  const han = s.match(/^[\p{Script=Han}]{1,2}/u);
  if (han) return han[0];
  return (s.match(/^[\p{L}\p{M}\p{N}'’-]+/u)?.[0] ?? '').toLowerCase();
}

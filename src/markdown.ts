/**
 * Turns a text or Markdown file into a model the rules can scan.
 * Everything that is not prose (front matter, code, URLs, link targets, HTML, comments,
 * regions switched off with plainvoice-disable) is replaced by spaces, so offsets,
 * line numbers and columns stay those of the original file.
 */

export type LineKind = 'blank' | 'code' | 'heading' | 'list' | 'list-cont' | 'quote' | 'table' | 'hr' | 'prose';

export type BlockKind = 'paragraph' | 'heading' | 'list' | 'quote' | 'table';

export interface Block {
  kind: BlockKind;
  /** 0-based, inclusive. */
  startLine: number;
  endLine: number;
  /** Offsets into the document, end exclusive. */
  start: number;
  end: number;
  /** The block's text from the `plain` view; line breaks inside it are spaces. */
  text: string;
}

export interface Doc {
  /** Input with BOM removed and line endings normalised to \n. */
  source: string;
  /** Non-prose replaced by spaces. Markdown markers (`**`, `#`, `-`, `>`) are kept. */
  masked: string;
  /** `masked` with emphasis and quote markers blanked and line breaks inside blocks turned into spaces. */
  plain: string;
  lineStarts: number[];
  kinds: LineKind[];
  blocks: Block[];
}

const FENCE = /^ {0,3}(`{3,}|~{3,})/;
const HEADING = /^ {0,3}#{1,6}(?:[ \t]|$)/;
const HR = /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/;
const SETEXT_EQ = /^ {0,3}=+[ \t]*$/;
const SETEXT_DASH = /^ {0,3}-+[ \t]*$/;
const LIST = /^[ \t]*(?:[-*+]|\d{1,9}[.)])[ \t]+\S/;
const QUOTE = /^[ \t]*>/;
const TABLE_SEP = /^[ \t]*\|?[ \t]*:?-{3,}:?[ \t]*(?:\|[ \t]*:?-{3,}:?[ \t]*)*\|?[ \t]*$/;

/**
 * Inline code and URLs are filled with this neutral character instead of spaces,
 * so that `name`: does not look like a space before the colon.
 */
export const PLACEHOLDER = '·';

function blank(a: string[], start: number, end: number, fill = ' '): void {
  for (let i = Math.max(0, start); i < end && i < a.length; i++) {
    if (a[i] === '\n') continue;
    a[i] = a[i] === ' ' || a[i] === '\t' ? ' ' : fill;
  }
}

function blankRegex(a: string[], text: string, re: RegExp, group = 0, fill = ' '): void {
  re.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m[0] === '') {
      re.lastIndex++;
      continue;
    }
    let start = m.index;
    let len = m[0].length;
    if (group > 0 && m[group] !== undefined) {
      start = m.index + m[0].indexOf(m[group]);
      len = m[group].length;
    }
    blank(a, start, start + len, fill);
  }
}

export function parse(input: string): Doc {
  const source = input.replace(/^﻿/, '').replace(/\r\n?/g, '\n');
  const lines = source.split('\n');
  const lineStarts: number[] = [];
  {
    let off = 0;
    for (const l of lines) {
      lineStarts.push(off);
      off += l.length + 1;
    }
  }
  const lineEnd = (i: number) => (lineStarts[i] ?? 0) + (lines[i] ?? '').length;
  const a = source.split('');
  const kinds: LineKind[] = lines.map(() => 'prose');

  // Front matter (YAML or TOML) at the very top.
  const fmOpen = lines[0]?.trim();
  if (fmOpen === '---' || fmOpen === '+++') {
    for (let j = 1; j < lines.length; j++) {
      const t = lines[j]?.trim();
      if (t === fmOpen || (fmOpen === '---' && t === '...')) {
        for (let k = 0; k <= j; k++) kinds[k] = 'code';
        blank(a, 0, lineEnd(j));
        break;
      }
    }
  }

  // Fenced code blocks.
  let fence: { ch: string; len: number } | null = null;
  for (let i = 0; i < lines.length; i++) {
    if (kinds[i] === 'code' && !fence) continue;
    const line = lines[i] ?? '';
    if (fence) {
      kinds[i] = 'code';
      blank(a, lineStarts[i] ?? 0, lineEnd(i));
      const m = line.match(/^ {0,3}(`{3,}|~{3,})[ \t]*$/);
      if (m && m[1] && m[1][0] === fence.ch && m[1].length >= fence.len) fence = null;
      continue;
    }
    const m = line.match(FENCE);
    if (m && m[1]) {
      fence = { ch: m[1][0] ?? '`', len: m[1].length };
      kinds[i] = 'code';
      blank(a, lineStarts[i] ?? 0, lineEnd(i));
    }
  }

  // HTML comments, including plainvoice-disable / -enable / -disable-next-line directives.
  {
    const text = a.join('');
    const re = /<!--([\s\S]*?)-->/g;
    let m: RegExpExecArray | null;
    let disabledFrom = -1;
    const lineOf = (off: number) => {
      let lo = 0;
      let hi = lineStarts.length - 1;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if ((lineStarts[mid] ?? 0) <= off) lo = mid;
        else hi = mid - 1;
      }
      return lo;
    };
    while ((m = re.exec(text))) {
      const body = (m[1] ?? '').trim().toLowerCase();
      const start = m.index;
      const end = m.index + m[0].length;
      if (body === 'plainvoice-disable' && disabledFrom < 0) disabledFrom = end;
      else if (body === 'plainvoice-enable' && disabledFrom >= 0) {
        blank(a, disabledFrom, start);
        disabledFrom = -1;
      } else if (body === 'plainvoice-disable-next-line') {
        const next = lineOf(end) + 1;
        if (next < lines.length) blank(a, lineStarts[next] ?? 0, lineEnd(next));
      }
      blank(a, start, end);
    }
    if (disabledFrom >= 0) blank(a, disabledFrom, a.length);
  }

  // Inline code, URLs, e-mail addresses, link targets, reference definitions, autolinks, HTML tags.
  {
    let text = a.join('');
    // Code spans may wrap onto the next line but never cross a blank line.
    blankRegex(a, text, /(`+)(?!`)(?:[^\n]|\n(?![ \t]*\n))*?[^`]\1(?!`)/g, 0, PLACEHOLDER);
    text = a.join('');
    blankRegex(a, text, /<[a-z][a-z0-9+.-]*:[^\s<>]*>/gi);
    blankRegex(a, text, /(?<=\])\((?:[^()\s]|\([^()\s]*\))*(?:[ \t]+(?:"[^"\n]*"|'[^'\n]*'))?\)/g);
    blankRegex(a, text, /^ {0,3}\[[^\]\n]+\]:[ \t]*\S.*$/gm);
    blankRegex(a, text, /\bhttps?:\/\/[^\s<>()\]]*[^\s<>()\].,;:!?'"»”’]/gi);
    blankRegex(a, text, /\bwww\.[^\s<>()\]]*[^\s<>()\].,;:!?'"»”’]/gi);
    blankRegex(a, text, /[\p{L}\p{N}._%+-]+@[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)+/gu);
    blankRegex(a, text, /<\/?[A-Za-z][A-Za-z0-9-]*(?:\s[^<>]*)?\/?>/g);
    // The "!" that marks a Markdown image is syntax, not an exclamation.
    blankRegex(a, text, /!(?=\[[^\]\n]*\]\()/g);
  }

  const masked = a.join('');
  const mlines = masked.split('\n');

  // Classify lines.
  for (let i = 0; i < mlines.length; i++) {
    if (kinds[i] === 'code') continue;
    const line = mlines[i] ?? '';
    const prev = i > 0 ? kinds[i - 1] : 'blank';
    if (line.trim() === '') kinds[i] = 'blank';
    else if (HEADING.test(line)) kinds[i] = 'heading';
    else if (SETEXT_EQ.test(line) && prev === 'prose') {
      kinds[i - 1] = 'heading';
      kinds[i] = 'hr';
    } else if (SETEXT_DASH.test(line) && prev === 'prose') {
      kinds[i - 1] = 'heading';
      kinds[i] = 'hr';
    } else if (HR.test(line)) kinds[i] = 'hr';
    else if (TABLE_SEP.test(line) && line.includes('-') && (line.includes('|') || prev === 'table')) {
      kinds[i] = 'table';
      if (i > 0 && prev === 'prose' && (mlines[i - 1] ?? '').includes('|')) kinds[i - 1] = 'table';
    } else if (/^[ \t]*\|/.test(line) || (prev === 'table' && line.includes('|'))) kinds[i] = 'table';
    else if (LIST.test(line)) kinds[i] = 'list';
    else if (QUOTE.test(line)) kinds[i] = 'quote';
    else if (prev === 'list' || prev === 'list-cont') kinds[i] = 'list-cont';
    else kinds[i] = 'prose';
  }

  // Plain view: blank emphasis markers and quote markers.
  const p = masked.split('');
  // `*` may open or close emphasis inside a word (needed for Chinese: 这是**加粗**的); `_` may not (snake_case).
  blankRegex(p, masked, /(?<![\p{L}\p{N}*_])_{1,3}(?=[^\s*_])|(?<=[^\s*_])_{1,3}(?![\p{L}\p{N}])|(?<![*\\])\*{1,3}(?=[^\s*])|(?<=[^\s*])\*{1,3}(?!\*)/gu);
  blankRegex(p, masked, /~~/g);
  blankRegex(p, masked, /^[ \t]*(?:>[ \t]?)+/gm);

  // Group lines into blocks.
  const blocks: Block[] = [];
  const kindOf = (k: LineKind): BlockKind | null =>
    k === 'prose' ? 'paragraph' : k === 'heading' ? 'heading' : k === 'list' ? 'list' : k === 'quote' ? 'quote' : k === 'table' ? 'table' : null;
  let i = 0;
  while (i < lines.length) {
    const k = kinds[i] ?? 'blank';
    const bk = kindOf(k);
    if (!bk) {
      i++;
      continue;
    }
    let j = i;
    if (bk === 'list') {
      while (j + 1 < lines.length && kinds[j + 1] === 'list-cont') j++;
    } else if (bk !== 'heading') {
      while (j + 1 < lines.length && kinds[j + 1] === k) j++;
    }
    const start = lineStarts[i] ?? 0;
    const end = lineEnd(j);
    for (let off = start; off < end; off++) if (p[off] === '\n') p[off] = ' ';
    blocks.push({ kind: bk, startLine: i, endLine: j, start, end, text: '' });
    i = j + 1;
  }
  const plain = p.join('');
  for (const b of blocks) b.text = plain.slice(b.start, b.end);

  return { source, masked, plain, lineStarts, kinds, blocks };
}

/** 1-based line and column of an offset. */
export function position(doc: Doc, offset: number): { line: number; column: number } {
  const ls = doc.lineStarts;
  let lo = 0;
  let hi = ls.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if ((ls[mid] ?? 0) <= offset) lo = mid;
    else hi = mid - 1;
  }
  return { line: lo + 1, column: offset - (ls[lo] ?? 0) + 1 };
}

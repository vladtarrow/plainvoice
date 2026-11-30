import { parse } from './markdown';
import type { LanguagePack } from './types';

export interface Detection {
  code: string;
  /** False when the text gave too little evidence; the first pack is used then. */
  confident: boolean;
}

const HAN = /\p{Script=Han}/gu;
const LETTER = /\p{L}/gu;
const TOKEN = /\p{L}[\p{L}\p{M}'’]*/gu;

/** Picks the pack whose stopwords and spelling hints fit the prose best. Code and URLs are ignored. */
export function detectLanguage(text: string, packs: LanguagePack[]): Detection {
  const first = packs[0];
  if (!first) throw new Error('no language packs loaded');
  if (packs.length === 1) return { code: first.code, confident: true };
  const prose = parse(text)
    .blocks.filter((b) => b.kind !== 'table')
    .map((b) => b.text)
    .join('\n');
  const letters = (prose.match(LETTER) || []).length;
  const han = (prose.match(HAN) || []).length;
  const cjkPack = packs.find((p) => p.units === 'cjk');
  if (cjkPack && letters > 0 && han / letters >= 0.25) return { code: cjkPack.code, confident: han >= 10 };

  const tokens = (prose.toLowerCase().match(TOKEN) || []).map((t) => t.replace(/’/g, "'"));
  if (tokens.length === 0) return { code: first.code, confident: false };
  const scores = packs
    .filter((p) => p.units !== 'cjk')
    .map((p) => {
      const stop = new Set(p.detect.stopwords.map((w) => w.toLowerCase()));
      let hits = 0;
      for (const t of tokens) if (stop.has(t)) hits++;
      let hint = 0;
      if (p.detect.hints) {
        const re = new RegExp(p.detect.hints.source, p.detect.hints.flags.includes('g') ? p.detect.hints.flags : `${p.detect.hints.flags}g`);
        hint = (prose.match(re) || []).length;
      }
      return { code: p.code, score: hits / tokens.length + (hint / tokens.length) * 0.5 };
    })
    .sort((a, b) => b.score - a.score);
  const best = scores[0];
  if (!best || best.score === 0) return { code: first.code, confident: false };
  const second = scores[1]?.score ?? 0;
  return { code: best.code, confident: tokens.length >= 8 && best.score >= 0.08 && best.score >= second * 1.25 };
}

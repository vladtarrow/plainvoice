/** The eight sections of every catalogue (`skills/plainvoice-<code>/tells.md#<category>`). */
export const CATEGORIES = [
  'phrases',
  'structures',
  'rhythm',
  'punctuation',
  'register',
  'quotes',
  'variants',
  'formatting',
] as const;

export type Category = (typeof CATEGORIES)[number];

/** 1 = weak alone, 2 = clear tell, 3 = near-certain machine habit. */
export type Weight = 1 | 2 | 3;

interface RuleBase {
  /** `<lang>.<category>.<slug>`, for example `es.phrases.opening-world`. */
  id: string;
  category: Category;
  weight: Weight;
  /**
   * One sentence in the pack's language: what the tell is and what to do instead.
   * Placeholders: {match}, {count}, {side}, {other}.
   */
  message: string;
  /** Only active when the active variant is one of these (for example `['pt-PT']`). */
  variants?: string[];
  /** Never active for these variants. */
  exceptVariants?: string[];
}

/** Regex rule, matched against the prose of the whole document. */
export interface PatternRule extends RuleBase {
  kind?: 'pattern';
  /** `g`, `m` and `u` are added automatically. Use `i` yourself when case does not matter. */
  patterns: RegExp[];
  /** Report only when the rule matches at least this many times in the document (default 1). */
  minCount?: number;
  /** Report only when the rule matches at least this often per 100 words (for habits that only matter when dense). */
  per100?: number;
}

export interface MixSide {
  /** Shown in messages as {side} / {other}, for example `es-ES` or `usted`. */
  label: string;
  patterns: RegExp[];
  /** When the active variant is one of these, this side is the expected one and every other side is flagged. */
  variants?: string[];
}

/**
 * Two or more competing conventions (variant vocabulary, forms of address, quotation-mark styles).
 * If the active variant selects a side, all other sides are flagged.
 * Otherwise, when more than one side occurs, the minority sides are flagged.
 */
export interface MixRule extends RuleBase {
  kind: 'mix';
  sides: MixSide[];
}

export type Rule = PatternRule | MixRule;

/** Parameters and native messages for the built-in document-level checks. Omit a check to turn it off. */
export interface PackChecks {
  /** Paragraphs whose sentences all have about the same length. Placeholders: {count}, {min}, {max}. */
  rhythm?: { message: string; minSentences?: number; maxCv?: number };
  /** Paragraphs of near-identical size, one after another. Placeholders: {count}. */
  paragraphs?: { message: string; minParagraphs?: number; maxCv?: number };
  /** Consecutive sentences that start with the same word. Placeholders: {count}, {word}. */
  openers?: { message: string; run?: number };
  /** Paragraphs where most sentences open with a connector. Placeholders: {count}, {total}, {list}. */
  transitions?: { message: string; words: RegExp; minShare?: number; minSentences?: number };
  /** Dash habit. Placeholders: {count}, {units}. */
  dashes?: { message: string; pattern: RegExp; per100?: number; minCount?: number };
  /** Exclamation habit. Placeholders: {count}, {units}. */
  exclamations?: { message: string; pattern?: RegExp; per100?: number; minCount?: number };
  /** Bold spans sprinkled through prose. Placeholders: {count}, {units}. */
  bold?: { message: string; per100?: number; minCount?: number };
  /** Runs of list items that all open with a bold label. Placeholders: {count}. */
  boldLead?: { message: string; run?: number };
  /** Emoji used as bullets or heading decoration. */
  emoji?: { message: string };
  /**
   * English-style Title Case in headings, for languages where it is foreign.
   * `smallWords`: articles, prepositions and conjunctions that stay lowercase mid-heading.
   * `contentRatio`: share of capitalised long words that also counts as Title Case (omit for German, where nouns are capitalised).
   */
  titleCase?: { message: string; smallWords: string[]; contentRatio?: number };
}

export interface LanguagePack {
  /** ISO 639-1 code: en, zh, es, de, fr, it, pt. */
  code: string;
  /** Name in the language itself. */
  name: string;
  englishName: string;
  /** Accepted values for --variant, for example ['es-ES', 'es-419', 'es-MX', 'es-AR']. */
  variants: string[];
  /** Variant assumed for variant-restricted rules when the user gives none (optional). */
  defaultVariant?: string;
  /** How text length is counted: whitespace words, or CJK characters converted to word equivalents. */
  units?: 'words' | 'cjk';
  /** Abbreviations that end in a period but do not end a sentence (lowercase, without the final period). */
  abbreviations?: string[];
  /** Data for --lang auto. */
  detect: { stopwords: string[]; hints?: RegExp };
  rules: Rule[];
  checks: PackChecks;
}

export interface Finding {
  rule: string;
  category: Category;
  weight: Weight;
  /** 1-based. */
  line: number;
  /** 1-based, in UTF-16 code units of the line. */
  column: number;
  length: number;
  /** The matched text, shortened to 80 characters. */
  text: string;
  message: string;
}

export interface Report {
  file?: string;
  lang: string;
  variant?: string;
  /** True when the language came from --lang auto. */
  detected: boolean;
  /** Words, or word equivalents for CJK text. */
  units: number;
  findings: Finding[];
  /** 0–100; higher reads more human. */
  score: number;
  label: ScoreLabel;
  byCategory: Record<Category, number>;
}

export type ScoreLabel = 'reads human' | 'a few tells' | 'noticeably machine-like' | 'heavy AI tells';

export interface CheckOptions {
  lang: string;
  variant?: string;
  /** Hide findings below this weight (they still count towards the score). */
  minWeight?: number;
}

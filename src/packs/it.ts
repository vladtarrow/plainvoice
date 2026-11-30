import type { LanguagePack } from '../types';

/**
 * Italian. Catalogue: skills/plainvoice-it/tells.md.
 * Placeholder pack: rules are being written; see docs/adding-a-language.md.
 */
const it: LanguagePack = {
  code: 'it',
  name: 'Italiano',
  englishName: 'Italian',
  variants: ['it-IT', 'it-CH', 'it-SM', 'it-VA'],
  units: 'words',
  detect: {
    stopwords: ['il', 'lo', 'la', 'i', 'gli', 'le', 'di', 'del', 'della', 'dei', 'degli', 'delle', 'che', 'e', 'è', 'un', 'una', 'uno', 'per', 'in', 'con', 'non', 'si', 'da', 'al', 'alla', 'sono', 'ma', 'come', 'più', 'anche', 'questo', 'questa', 'nel', 'nella', 'sul', 'perché', 'già', 'tra', 'ha', 'hanno', 'essere', 'molto'],
    hints: /zion[ei](?!\p{L})|(?<![\p{L}])gli(?!\p{L})|(?<![\p{L}])(?:dell|nell|all|sull|dall)['’]|ità(?!\p{L})|più|può|perché/u,
  },
  rules: [],
  checks: {},
};

export default it;

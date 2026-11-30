import type { LanguagePack } from '../types';

/**
 * German. Catalogue: skills/plainvoice-de/tells.md.
 * Placeholder pack: rules are being written; see docs/adding-a-language.md.
 */
const de: LanguagePack = {
  code: 'de',
  name: 'Deutsch',
  englishName: 'German',
  variants: ['de-DE', 'de-AT', 'de-CH'],
  units: 'words',
  detect: {
    stopwords: ['der', 'die', 'das', 'und', 'ist', 'nicht', 'ein', 'eine', 'einen', 'einem', 'zu', 'den', 'dem', 'des', 'mit', 'von', 'sich', 'auf', 'für', 'im', 'auch', 'es', 'sie', 'wir', 'ich', 'du', 'aber', 'oder', 'wie', 'bei', 'nach', 'aus', 'noch', 'nur', 'werden', 'wird', 'sind', 'hat', 'haben', 'kann', 'dass', 'wenn', 'sehr', 'über'],
    hints: /[äöüß]|sch|ung(?![a-zäöü])|keit(?![a-z])|heit(?![a-z])/u,
  },
  rules: [],
  checks: {},
};

export default de;

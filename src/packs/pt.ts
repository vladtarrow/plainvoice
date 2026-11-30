import type { LanguagePack } from '../types';

/**
 * Portuguese. Catalogue: skills/plainvoice-pt/tells.md.
 * Placeholder pack: rules are being written; see docs/adding-a-language.md.
 */
const pt: LanguagePack = {
  code: 'pt',
  name: 'Português',
  englishName: 'Portuguese',
  variants: ['pt-BR', 'pt-PT', 'pt-AO', 'pt-MZ'],
  units: 'words',
  detect: {
    stopwords: ['o', 'a', 'os', 'as', 'do', 'da', 'dos', 'das', 'que', 'e', 'em', 'no', 'na', 'um', 'uma', 'para', 'com', 'não', 'por', 'mais', 'se', 'é', 'como', 'mas', 'foi', 'ao', 'ele', 'à', 'seu', 'sua', 'ou', 'quando', 'muito', 'já', 'também', 'só', 'pelo', 'pela', 'até', 'isso', 'você', 'está', 'são', 'ser', 'tem'],
    hints: /ção|ções|[ãõ]|lh|nh/u,
  },
  rules: [],
  checks: {},
};

export default pt;

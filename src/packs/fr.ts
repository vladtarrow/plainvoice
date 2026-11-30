import type { LanguagePack } from '../types';

/**
 * French. Catalogue: skills/plainvoice-fr/tells.md.
 * Placeholder pack: rules are being written; see docs/adding-a-language.md.
 */
const fr: LanguagePack = {
  code: 'fr',
  name: 'Français',
  englishName: 'French',
  variants: ['fr-FR', 'fr-BE', 'fr-CH', 'fr-CA', 'fr-LU'],
  units: 'words',
  detect: {
    stopwords: ['le', 'la', 'les', 'des', 'du', 'et', 'est', 'que', 'qui', 'un', 'une', 'en', 'dans', 'pour', 'pas', 'ne', 'sur', 'au', 'aux', 'avec', 'ce', 'ces', 'il', 'elle', 'nous', 'vous', 'ils', 'sont', 'mais', 'ou', 'par', 'plus', 'son', 'sa', 'ses', 'leur', 'cette', 'été', 'être', 'fait', 'comme', 'tout'],
    hints: /[çœ]|(?<![\p{L}])(?:qu|l|d|j|n|c|s)['’]\p{L}|eau(?!\p{L})|eux(?!\p{L})/u,
  },
  rules: [],
  checks: {},
};

export default fr;

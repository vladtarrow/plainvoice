import type { LanguagePack } from '../types';

/**
 * Spanish. Catalogue: skills/plainvoice-es/tells.md.
 * Placeholder pack: rules are being written; see docs/adding-a-language.md.
 */
const es: LanguagePack = {
  code: 'es',
  name: 'Español',
  englishName: 'Spanish',
  variants: ['es-ES', 'es-419', 'es-MX', 'es-AR', 'es-CO', 'es-CL', 'es-PE', 'es-US'],
  units: 'words',
  detect: {
    stopwords: ['el', 'la', 'los', 'las', 'del', 'que', 'y', 'en', 'un', 'una', 'por', 'con', 'para', 'es', 'se', 'no', 'su', 'al', 'lo', 'como', 'más', 'pero', 'sus', 'le', 'ya', 'este', 'esta', 'también', 'muy', 'sin', 'sobre', 'hay', 'donde', 'cuando', 'porque', 'está', 'son', 'ser', 'tiene', 'pueden'],
    hints: /[ñ¿¡]|ción|ciones/u,
  },
  rules: [],
  checks: {},
};

export default es;

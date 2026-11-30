import type { LanguagePack } from '../types';

/**
 * Chinese. Catalogue: skills/plainvoice-zh/tells.md.
 * Placeholder pack: rules are being written; see docs/adding-a-language.md.
 */
const zh: LanguagePack = {
  code: 'zh',
  name: '中文',
  englishName: 'Chinese',
  variants: ['zh-CN', 'zh-SG', 'zh-TW', 'zh-HK', 'zh-MO'],
  units: 'cjk',
  detect: {
    stopwords: ['的', '了', '是', '在', '和', '有', '就', '不', '都', '这', '也', '你', '我们', '他们', '一个'],
    hints: /[的了是在和]/u,
  },
  rules: [],
  checks: {},
};

export default zh;

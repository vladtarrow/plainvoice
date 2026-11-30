import type { LanguagePack } from '../types';
import de from './de';
import en from './en';
import es from './es';
import fr from './fr';
import it from './it';
import pt from './pt';
import zh from './zh';

/** All packs, English first (the fallback when detection is unsure). */
export const PACKS: LanguagePack[] = [en, zh, es, de, fr, it, pt];

export { de, en, es, fr, it, pt, zh };

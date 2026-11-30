import type { Finding, LanguagePack, Report, Rule } from './types';
import { VERSION } from './version';

export interface Style {
  bold(s: string): string;
  dim(s: string): string;
  red(s: string): string;
  yellow(s: string): string;
  green(s: string): string;
  cyan(s: string): string;
}

const wrap = (open: number, close: number) => (s: string) => `\u001b[${open}m${s}\u001b[${close}m`;
export const COLOR: Style = { bold: wrap(1, 22), dim: wrap(2, 22), red: wrap(31, 39), yellow: wrap(33, 39), green: wrap(32, 39), cyan: wrap(36, 39) };
const id = (s: string) => s;
export const PLAIN: Style = { bold: id, dim: id, red: id, yellow: id, green: id, cyan: id };

function scoreColor(score: number, st: Style): (s: string) => string {
  if (score >= 85) return st.green;
  if (score >= 65) return st.cyan;
  if (score >= 40) return st.yellow;
  return st.red;
}

function pad(s: string, n: number): string {
  return s.length >= n ? s : s + ' '.repeat(n - s.length);
}

export function formatText(reports: Report[], st: Style): string {
  const out: string[] = [];
  for (const r of reports) {
    const where = r.file ?? '<stdin>';
    const lang = `${r.lang}${r.variant ? ` (${r.variant})` : ''}${r.detected ? ', auto' : ''}`;
    const sc = scoreColor(r.score, st);
    out.push(`${st.bold(where)}  ${st.dim(`${lang} · ${r.units} words`)}  ${sc(st.bold(`${r.score}/100`))} ${sc(r.label)}`);
    const locWidth = Math.max(6, ...r.findings.map((f) => `${f.line}:${f.column}`.length + 2));
    for (const f of r.findings) {
      const dots = pad('●'.repeat(f.weight), 3);
      const mark = f.weight === 3 ? st.red(dots) : f.weight === 2 ? st.yellow(dots) : st.dim(dots);
      out.push(`  ${pad(`${f.line}:${f.column}`, locWidth)}${mark} ${pad(f.category, 12)} ${f.text ? `${st.bold(f.text)}  ` : ''}${f.message}  ${st.dim(f.rule)}`);
    }
    const cats = Object.entries(r.byCategory)
      .filter(([, n]) => n > 0)
      .map(([c, n]) => `${c} ${n}`)
      .join(' · ');
    const total = Object.values(r.byCategory).reduce((a, b) => a + b, 0);
    const hidden = total - r.findings.length;
    const shownNote = hidden > 0 ? ` (${r.findings.length} shown, ${hidden} below --min-weight)` : '';
    out.push(st.dim(`  ${total === 0 ? 'no tells found' : `${total} finding${total === 1 ? '' : 's'}${shownNote}: ${cats}`}`));
    out.push('');
  }
  if (reports.length > 1) {
    const avg = Math.round(reports.reduce((a, r) => a + r.score, 0) / reports.length);
    const low = reports.reduce((a, r) => (r.score < a.score ? r : a));
    out.push(`${reports.length} files · average ${avg}/100 · lowest ${low.file ?? '<stdin>'} (${low.score})`);
  }
  return out.join('\n').replace(/\n+$/, '\n');
}

export function formatJson(reports: Report[]): string {
  return `${JSON.stringify({ tool: 'plainvoice', version: VERSION, files: reports }, null, 2)}\n`;
}

const escData = (s: string) => s.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
const escProp = (s: string) => escData(s).replace(/:/g, '%3A').replace(/,/g, '%2C');

/** GitHub Actions workflow commands: one annotation per finding, one notice per file. */
export function formatGithub(reports: Report[]): string {
  const out: string[] = [];
  for (const r of reports) {
    const file = r.file ?? 'stdin';
    for (const f of r.findings) {
      const level = f.weight >= 2 ? 'warning' : 'notice';
      out.push(`::${level} file=${escProp(file)},line=${f.line},col=${f.column},title=${escProp(`plainvoice ${f.rule}`)}::${escData(`${f.text ? `${f.text}: ` : ''}${f.message}`)}`);
    }
    out.push(`::notice file=${escProp(file)},title=plainvoice score::${escData(`${r.score}/100 (${r.label}), ${r.findings.length} findings, ${r.units} words`)}`);
  }
  return `${out.join('\n')}\n`;
}

export function formatRules(packs: LanguagePack[], st: Style): string {
  const out: string[] = [];
  for (const p of packs) {
    out.push(st.bold(`${p.code} · ${p.name} · variants: ${p.variants.join(', ')}`));
    for (const r of p.rules as Rule[]) {
      const scope = r.variants?.length ? ` [${r.variants.join(', ')}]` : '';
      out.push(`  ${pad(r.id, 44)} ${r.weight}  ${r.message}${st.dim(scope)}`);
    }
    const checks = Object.keys(p.checks);
    if (checks.length) out.push(st.dim(`  built-in checks: ${checks.join(', ')}`));
    out.push('');
  }
  return out.join('\n');
}

export function findingLine(f: Finding): string {
  return `${f.line}:${f.column} ${f.rule} ${f.message}`;
}

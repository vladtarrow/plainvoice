import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runCli, type Io } from '../src/cli';
import { check } from '../src/engine';
import { PACKS } from '../src/packs/index';
import type { Finding, LanguagePack } from '../src/types';

export const ROOT = join(import.meta.dir, '..');

export function fixture(lang: string, name: string): string {
  return readFileSync(join(ROOT, 'test', 'fixtures', lang, name), 'utf8');
}

export function pack(code: string): LanguagePack {
  const p = PACKS.find((x) => x.code === code);
  if (!p) throw new Error(`no pack ${code}`);
  return p;
}

/** Rule ids found in `text`, in order. */
export function ids(text: string, code: string, variant?: string): string[] {
  return check(text, pack(code), { variant }).findings.map((f) => f.rule);
}

/** True when `rule` fires on `text`. */
export function fires(text: string, code: string, rule: string, variant?: string): boolean {
  return ids(text, code, variant).includes(rule);
}

export function findings(text: string, code: string, variant?: string): Finding[] {
  return check(text, pack(code), { variant }).findings;
}

export interface RuleCase {
  rule: string;
  /** Text on which the rule must fire. */
  hit: string;
  /** Text on which the rule must stay quiet (a near miss or the natural rewrite). */
  miss?: string;
  variant?: string;
}

/**
 * One test per case, plus a coverage test: every rule of the pack needs at least one case.
 * Call inside describe().
 */
export function testRuleCases(code: string, cases: RuleCase[]): void {
  const { test, expect } = require('bun:test') as typeof import('bun:test');
  for (const c of cases) {
    test(`${c.rule} fires: ${c.hit.slice(0, 48).replace(/\n/g, ' ')}`, () => {
      expect(ids(c.hit, code, c.variant)).toContain(c.rule);
    });
    if (c.miss !== undefined) {
      const miss = c.miss;
      test(`${c.rule} quiet: ${miss.slice(0, 48).replace(/\n/g, ' ')}`, () => {
        expect(ids(miss, code, c.variant)).not.toContain(c.rule);
      });
    }
  }
  test(`every ${code} rule has a case`, () => {
    const covered = new Set(cases.map((c) => c.rule));
    expect(pack(code).rules.map((r) => r.id).filter((id) => !covered.has(id))).toEqual([]);
  });
  test(`${code} rule ids are unique, prefixed and categorised`, () => {
    const seen = new Set<string>();
    for (const r of pack(code).rules) {
      expect(r.id.startsWith(`${code}.${r.category}.`)).toBe(true);
      expect(seen.has(r.id)).toBe(false);
      seen.add(r.id);
      expect(r.message.trim().length).toBeGreaterThan(10);
    }
  });
}

export interface FakeIo extends Io {
  stdout: string;
  stderr: string;
}

export function fakeIo(stdin = '', cwd = ROOT): FakeIo {
  const io: FakeIo = {
    stdout: '',
    stderr: '',
    out: (s) => {
      io.stdout += s;
    },
    err: (s) => {
      io.stderr += s;
    },
    readStdin: async () => stdin,
    stdinIsTTY: stdin === '',
    stdoutIsTTY: false,
    env: {},
    cwd,
    platform: process.platform,
  };
  return io;
}

export async function cli(args: string[], stdin = ''): Promise<{ code: number; out: string; err: string }> {
  const io = fakeIo(stdin);
  const code = await runCli(args, { packs: PACKS }, io);
  return { code, out: io.stdout, err: io.stderr };
}

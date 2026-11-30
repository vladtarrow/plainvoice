# Contributing

Thanks for helping. The most useful contributions are corrections from native speakers: a tell we missed, a false positive, an example that reads wrong, or a regional usage we got backwards.

## Quick start

You need [Bun](https://bun.sh) 1.3 or newer, and Node.js 20 or newer to try the built checker.

```bash
bun install
bun test
bun run check path/to/draft.md
```

After changing anything in `src/`, run `bun run build`. It regenerates `dist/plainvoice.mjs` and each skill's `scripts/check.mjs`; commit those files too, because CI fails when they are out of date.

## What goes where

| Change | Files |
|---|---|
| A tell, an example, a rule for keeping meaning | `skills/plainvoice-<code>/tells.md`, `examples.md`, `SKILL.md` |
| A checker rule | `src/packs/<code>.ts` and a case in `test/<code>.test.ts` |
| The engine, Markdown handling, output | `src/*.ts` and `test/engine.test.ts` or `test/cli.test.ts` |
| A new language | read [docs/adding-a-language.md](docs/adding-a-language.md) first |

## Ground rules

- Write the skill text natively in its language. Don't translate the English skill.
- Every checker rule needs a test case that fires and, where possible, a near miss that doesn't.
- Write examples fresh, with invented people and companies.
- Don't copy text from other catalogues of AI-writing tells (blader/humanizer and its forks, Wikipedia's "Signs of AI writing" and similar). Ideas are fine; the wording must be your own.
- Commit messages: short and plain (`feat: ...`, `fix: ...`, `docs: ...`, `test: ...`).

## Reporting a false positive

Open an issue with the text (or a short excerpt), the command you ran, the rule id from the output, and why the text is fine. If a rule is right in most texts but wrong in a genre, say which genre.

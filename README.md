**English** | [简体中文](README.zh-CN.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Português](README.pt-BR.md)

# plainvoice

Make AI-written text sound human in seven languages: one agent skill per language that knows that language's own tells, plus an offline checker that flags them by line.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![CI](https://github.com/vladtarrow/plainvoice/actions/workflows/ci.yml/badge.svg)](https://github.com/vladtarrow/plainvoice/actions/workflows/ci.yml)

![Checker output for a machine-written product blurb and for its rewrite](docs/demo.svg)

Real output of the checker on [docs/demo/before.md](docs/demo/before.md) and [docs/demo/after.md](docs/demo/after.md). The image is regenerated from those files with `bun run demo`.

## Quick start

Add the skills to your agent (Claude Code, Codex, Cursor, OpenCode and other agents that read Agent Skills):

```bash
npx skills add vladtarrow/plainvoice
```

Then ask in your language, for example "humanize docs/launch-post.md", «quítale el tono de IA a este correo» or 帮我把这段话的 AI 味去掉. The agent picks the matching skill.

To check files without an agent (offline, no API key, Node.js 20 or newer):

```bash
npx -y github:vladtarrow/plainvoice check README.md docs/
```

The commands are the same in Windows PowerShell and in macOS or Linux shells.

### Other ways to install

Only one language, for example French:

```bash
npx skills add vladtarrow/plainvoice --skill plainvoice-fr
```

As a Claude Code plugin, with all seven skills:

```text
/plugin marketplace add vladtarrow/plainvoice
/plugin install plainvoice@plainvoice
```

## Features

- Seven skills, each written in its own language: English, Chinese, Spanish, German, French, Italian and Portuguese. None is a translation of an English list. Spanish calques, the French space before `; : ! ?`, German „Anführungszeichen“, Chinese full-width punctuation and 翻译腔 each have their own entries.
- Regional variants: en-US and en-GB, es-ES and es-419, pt-BR and pt-PT, de-DE, de-AT and de-CH, fr-FR, fr-BE, fr-CH and fr-CA, it-IT and it-CH, zh-CN, zh-TW and zh-HK. The skills cover spelling, vocabulary, quotation marks and forms of address, and keep a text in one variant; the checker flags mixing.
- The meaning stays put. Every skill follows the same rules: keep every number, name, date, quote and link; add no facts or anecdotes; keep hedges as strong or weak as they were; keep the author's form of address and their quirks; don't trade one tell for another.
- Nine fresh before/after examples per language: a blog opening, landing-page copy, a work email, a LinkedIn-style post, a README paragraph, a support reply, a report summary, an opinion piece and one pair in two regional variants.
- An offline checker that reports each finding with its line and column, gives a 0–100 score, prints text, JSON or GitHub annotations, and can fail a CI job with `--fail-under`. It needs no model, no network and no runtime dependencies. Each skill carries its own copy, so the agent can measure a draft before and after the rewrite.
- Markdown support: the checker skips code, front matter, URLs, link targets and HTML, and anything between `<!-- plainvoice-disable -->` and `<!-- plainvoice-enable -->`.

## How it works

### The skills

Each skill has three files. `SKILL.md` holds the workflow (work out who the text is for and in which variant; mark the tells; rewrite in passes; compare the facts; check again), the rules for keeping meaning and voice, and a short checklist. `tells.md` is the full catalogue in eight sections: stock phrases, sentence structures, rhythm, punctuation, register, quotation marks, regional variants and formatting. `examples.md` holds the before/after pairs. The agent reads the two long files only when it needs them, so a skill costs little context until it is used.

If you give the agent a sample of your own writing, the skills tell it to match how the sample sounds: sentence length, word choice, punctuation.

### The checker

1. It reads the file and blanks everything that is not prose (code, front matter, URLs, HTML), keeping line numbers intact.
2. It runs the language's pattern rules (stock phrases, calques, punctuation habits) and its mix rules, which catch two conventions in one text: US and UK spelling, `tú` and `usted`, `« »` and `" "`, simplified and traditional characters.
3. It runs document checks: sentences of near-identical length in a paragraph, repeated sentence openers, chains of connectors, too many dashes or exclamation marks, sprinkled bold, emoji bullets and English-style Title Case in headings for languages where it is foreign.
4. It scores the text: `100 × e^(−d/8)`, where `d` is the weighted number of findings per 100 words. Each rule counts at most three times, or more in long texts. 100 means nothing was found; below 40, the text reads as machine-made.

The language is detected per file from common words and spelling. `--lang` and `--variant` override it.

```text
plainvoice check <file|dir|glob|-> [--lang en|zh|es|de|fr|it|pt|auto] [--variant es-419]
                 [--format text|json|github] [--fail-under 80] [--min-weight 2]
plainvoice rules --lang de
```

To check pull requests, add a step to a GitHub Actions workflow:

```yaml
- run: npx -y github:vladtarrow/plainvoice check docs/ --format github --fail-under 70
```

Or use the Action, which marks the same findings on the pull request:

```yaml
- uses: vladtarrow/plainvoice@v0.1.1
  with:
    paths: docs/ README.md
    min-score: 70
```

## Comparison

| | plainvoice | [blader/humanizer](https://github.com/blader/humanizer) | [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop) | [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop) | [yanstd888/humanizer-lint](https://github.com/yanstd888/humanizer-lint) |
|---|---|---|---|---|---|---|
| What it is | 7 skills and a checker | skill | skill | skill | skill | linter and skill |
| Languages | en, zh, es, de, fr, it, pt, each written natively | English | Chinese | English | English | word lists for en, id, es, ms, fr, de, pt, zh |
| Regional variants | yes | not stated | not stated | not stated | not stated | not stated |
| Offline checker | yes, with line numbers and a score; also inside each skill | no | no | no | no | yes, with line numbers and a score |
| License | MIT | MIT | MIT | MIT | MIT | MIT |
| Stars on 2026-11-30 | new | 75,062 | 24,037 | 19,314 | 13,889 | 117 |

If you write in one language only, a dedicated skill may suit you: [marmbiz/humanizer-de](https://github.com/marmbiz/humanizer-de) (German, with optional Python audit scripts), [carlosafjr-dev/humanizer-br](https://github.com/carlosafjr-dev/humanizer-br) (Brazilian Portuguese), [ilyautov/humanizer-ru](https://github.com/ilyautov/humanizer-ru) (Russian), [gonta223/humanizer-ja](https://github.com/gonta223/humanizer-ja) (Japanese) and [IsaacEryn/humanizer-ko](https://github.com/IsaacEryn/humanizer-ko) (Korean).

## FAQ

**Will this get text past AI detectors?** No. It isn't built for that, and we don't test against detectors: the skills edit for human readers and remove the habits those readers notice and tire of. If your school or employer asks you to disclose AI help, disclose it.

**Is the checker an AI detector?** No. It counts writing habits, and people write "in conclusion" too. One hit means little; a cluster means more, which is why the score depends on density.

**What about privacy?** The checker runs on your machine, reads only the files you pass and makes no network calls. When your agent uses a skill, the text goes to the model provider your agent already uses, as with any prompt. See [SECURITY.md](SECURITY.md).

**What are the limits?** The checker uses patterns and counts, not understanding. It flags some fine text (dialogue, poetry, quoted speech, "robust" in a statistics paper) and misses tells that need meaning, such as an invented statistic or a paragraph that says nothing. Texts under 60 words are scored as if they had 60. Chinese length is counted in word equivalents of 1.6 characters.

**How do I silence a rule?** Wrap a passage in `<!-- plainvoice-disable -->` and `<!-- plainvoice-enable -->`, put `<!-- plainvoice-disable-next-line -->` above a line, or hide weak hints with `--min-weight 2`.

**Why seven skills instead of one?** An agent loads only the skill for the language at hand, and each skill can be written by and for speakers of that language.

**Does it work on Windows?** Yes. CI runs on Windows, Linux and macOS, and the checker expands `*` and `**` itself because PowerShell leaves them to the program.

## Contributing

Corrections from native speakers help most: a tell we missed, a false positive, an example that sounds wrong. See [CONTRIBUTING.md](CONTRIBUTING.md), and [docs/adding-a-language.md](docs/adding-a-language.md) to add a language.

## License

[MIT](LICENSE), © 2026 Vladyslav Tarasenko.

## Credits

- [blader/humanizer](https://github.com/blader/humanizer) by Siqi Chen (MIT) gave us the idea of an agent skill that edits out the signs of AI writing. plainvoice copies none of its text; each catalogue here was written from scratch in its own language.
- humanizer builds on Wikipedia's [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing), maintained by WikiProject AI Cleanup.
- [yanstd888/humanizer-lint](https://github.com/yanstd888/humanizer-lint) is a similar offline linter and worth a look.

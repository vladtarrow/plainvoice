# Changelog

## 0.1.1 (2026-11-30)

- GitHub Action `vladtarrow/plainvoice@v0.1.1` (`action.yml`): checks Markdown and text files in a workflow, annotates findings on the pull request and can fail the job below a minimum score. Inputs: `paths`, `language`, `variant`, `min-score`, `min-weight`.
- README in all seven languages shows how to use the Action.

## 0.1.0 (2026-11-30)

- Seven agent skills, one per language (en, zh, es, de, fr, it, pt), each with its own catalogue of AI-writing tells, nine before/after examples and rules for keeping meaning, facts and voice.
- Offline checker: Markdown-aware, line and column numbers, 0–100 score, text, JSON and GitHub-annotation output, `--fail-under` for CI, `--variant` for regional variants. Bundled for Node.js and copied into each skill.
- Claude Code plugin and same-repo marketplace.

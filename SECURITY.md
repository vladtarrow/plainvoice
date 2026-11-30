# Security

## What runs on your machine

- **The skills** are Markdown instructions for your coding agent. They contain no code and ask the agent to edit only the text you point it at.
- **The checker** (`dist/plainvoice.mjs` and each skill's `scripts/check.mjs`) reads the files or standard input you pass and prints a report. It writes no files, opens no network connections, runs no other programs and has no runtime dependencies. The bundles are generated from `src/` by `scripts/build.ts`, and CI fails if the committed bundles differ from a fresh build.
- `npx -y github:vladtarrow/plainvoice` downloads this repository from GitHub through npm. Pin a commit (`github:vladtarrow/plainvoice#<sha>`) if you need a fixed version.

## Privacy

The checker is offline. When an agent uses a skill to rewrite text, the text goes to whatever model provider your agent already uses, as with any other prompt.

## Reporting a vulnerability

Please use GitHub's private vulnerability reporting (Security tab → "Report a vulnerability") rather than a public issue. Expect a first reply within a week.

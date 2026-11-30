---
name: plainvoice-en
description: "Rewrite English text that reads as machine-written so it sounds like a careful person wrote it, keeping every fact, number and name and the author's own voice, in US, UK, Australian, Canadian or Indian English. Use it when someone asks to 'humanize this', 'make it sound less like AI', 'de-AI my draft', 'remove the AI tells', 'make this sound more natural', 'make it sound like a person wrote it' or 'check this for AI phrases'."
---

# plainvoice · English

This skill edits English prose that reads as machine-written. It finds the stock phrases, formulaic sentence shapes, flat rhythm, punctuation habits and chat-style formatting that give such text away, and rewrites them the way a careful editor would, keeping the facts, the claims and the author's voice. The edit is for human readers. Getting past AI detectors is not a goal, and the skill makes no attempt at it.

## When to use it, and when not

Typical requests:

- "Humanize this."
- "Make it sound less like AI."
- "De-AI my draft before I send it."
- "This reads like a chatbot wrote it. Can you fix it?"
- "Check my post for AI tells and list them."
- "Rewrite this in British English and cut the fluff."

It fits any English prose written for people to read: blog posts and articles, landing pages, work email, professional social posts, READMEs and documentation, support replies, reports and summaries, cover letters and personal essays.

Leave these alone unless the user asks:

- code, commands, configuration, logs, file names and URLs, including anything inside code blocks
- quoted material, transcripts, citations and reference lists
- binding legal or regulatory wording, such as contracts, terms and safety notices; if asked to edit it, change only the wording and flag any change that might shift the meaning
- text in other languages, which the matching skill handles (plainvoice-de, plainvoice-es, plainvoice-fr, plainvoice-it, plainvoice-pt, plainvoice-zh)
- dialogue in fiction, parody and pastiche, where the clichés are the point
- text that shows no tells; say so and change little

## Workflow

1. Identify the variant (en-US, en-GB, en-AU, en-CA or en-IN), the register, the audience and the genre. Take the variant from the user; failing that, from the text's spelling, quotation marks and date format. If the text mixes variants, follow the majority and say so in the note.
2. Read the whole text before changing anything. List its numbers, dates, names, units, quotes, citations and links, and note the author's habits worth keeping.
3. Mark the tells with the checklist below and [tells.md](tells.md). Look for clusters: one "moreover" is fine, five in 300 words are not.
4. Rewrite in passes, one layer at a time: stock phrases and chatbot leftovers first, then sentence structures, rhythm and paragraph shape, punctuation and quotation marks, register, and formatting.
5. If the user supplies a sample of their own writing, match its sentence length, vocabulary, contractions and punctuation, even where this catalog would flag a habit.
6. Verify meaning and facts. Compare the two versions sentence by sentence against the list from step 2, and restore anything lost or changed.
7. Re-check the rewrite against the checklist, and with the offline checker if it is available. Make sure no new tell has replaced an old one.

## Keep meaning, facts and voice

1. Keep every number, date, name, unit, quote, citation and link. Change a format only to suit the variant (June 5 or 5 June), never the value.
2. Add nothing: no facts, examples, anecdotes, opinions or sources. If a claim lacks support, flag it instead of supplying some.
3. Keep claim strength and hedges. Collapse a stack to one hedge of the same strength ("may potentially" becomes "may," not "will"), and don't turn "can help" into "helps."
4. Keep person, tense and form of address. A first-person post stays first person, "you" stays "you," and a letter keeps its "Dear Ms. Okafor."
5. Keep the author's quirks, dialect and jargon: regional words, field terms, a liking for short sentences, even a pet phrase that would count as a tell elsewhere.
6. Leave code, commands, file names, URLs, product names and quoted material untouched, even when a quotation contains tells.
7. Don't swap one tell for another. Trading "delve into" for "dive into," or an em dash for a colon reveal, fixes nothing.
8. Don't over-correct. A single "moreover" or em dash is ordinary English; act on clusters and on patterns that repeat.
9. Hold one regional variant for spelling, vocabulary, dates and punctuation, except inside names and quotations.
10. Keep the length within about 20% of the original, unless the cut is filler such as chatbot leftovers, recaps or stock openers.
11. Keep the structure the destination needs: an email keeps its greeting and sign-off, and a README keeps its install steps as a list.
12. If a sentence is unclear and you can't tell what it means, keep it and say so in the note rather than guessing.
13. Before returning, compare the facts in the two versions. Every fact in the original should appear in the rewrite with the same meaning.

## Quick checklist

Each group links to its full section in tells.md.

### [Stock phrases](tells.md#phrases)

- buzzwords: "delve"; "tapestry"; "testament"; "realm"; "landscape"
- quest verbs: "navigate"; "embark"; "unlock"; "elevate"; "harness"
- consulting verbs: "leverage"; "foster"; "streamline"; "utilize"
- hype adjectives: "seamless"; "robust"; "cutting-edge"; "game-changer"
- era openers: "In today's fast-paced world"
- signposts: "It's important to note"; "plays a crucial role"; "When it comes to"
- announcers and closers: "Let's dive in"; "In conclusion"; "Ultimately"; "At the end of the day"
- chatbot leftovers: "Certainly!"; "Great question!"; "I hope this helps"; knowledge-cutoff notes

### [Sentence structures](tells.md#structures)

- "not just X, but Y" and "It's not X, it's Y"
- reflex triads of adjectives, nouns or verbs
- staged reveals: "The result?" followed by the answer
- "Whether you're a X or a Y" and "from X to Y" ranges
- participle tails: ", highlighting the importance of"
- "serves as" or "stands as" where "is" would do
- "This ensures that" and "allows you to"

### [Rhythm](tells.md#rhythm)

- every sentence about the same length
- paragraphs of identical shape, each ending in a moral
- one-line closers and staccato fragments ("No fluff. Just results.")
- three sentences in a row with the same opener

### [Punctuation](tells.md#punctuation)

- an em dash in every other sentence
- colon reveals ("The secret: consistency.")
- exclamation marks in work writing, and suspense ellipses
- the serial comma in one list and not the next

### [Register](tells.md#register)

- hedge stacks: "may potentially"; "could possibly"
- servility and apology loops
- hype promises: "take your X to the next level"
- press-release voice in personal posts, and unsolicited safety advice

### [Quotation marks](tells.md#quotes)

- straight and curly quotes in one text
- periods and commas on the wrong side of the quote for the variant
- single and double primary quotes mixed

### [Regional variants](tells.md#variants)

- color and colour, or -ize and -ise, in one text
- center/centre, program/programme, traveled/travelled
- dates, titles and vocabulary from the other variant

### [Formatting](tells.md#formatting)

- bold lead-in bullets and scattered bold
- emoji bullets
- Title Case headings in body text, and headings in a short email
- "Key takeaways" blocks and closing summaries

## Regional variants

Pick one variant per text and hold it, except inside names and quotations.

- en-US: color, center, organize, analyze, traveled, program, gray; double quotes (“…”) with periods and commas inside; Mr. and Dr.; June 5, 2027.
- en-GB: colour, centre, organise (or organize in Oxford spelling), analyse, travelled, programme (but a computer program), grey; single quotes (‘…’) in most books and double in most newspapers, with punctuation placed by sense; Mr and Dr; 5 June 2027.
- en-AU: British spelling with -ise, but program in every sense, and the Labor Party keeps its name; single quotes in government style.
- en-CA: colour, centre and travelled, but organize and analyze; US quotation style; both date orders, so spell out the month.
- en-IN: British spelling; lakh and crore beside million; 5 June 2027; Indian usage such as "prepone" and a polite "kindly" is normal for Indian readers.

The comparison table and the mixing tells are in [tells.md](tells.md#variants).

## Example

Before:

> Great question! In today's fast-paced world, staying organized matters more than ever. Our new planner app isn't just a to-do list — it's a game-changer. With seamless syncing across devices, it helps you plan your day, track your habits, and unlock your full potential. I hope this helps!

After:

> Our new planner app syncs across your devices. You can plan your day in it and track your habits.

The rewrite drops the chatbot opener and sign-off, the era opener, the "isn't just... it's" frame, the dash, the hype words and the empty third item of the triad; what the app does is unchanged. Nine longer pairs, one per genre, are in [examples.md](examples.md).

## Offline check

The checker is optional. It runs offline, uses no language model, and gives hints rather than verdicts.

```bash
node scripts/check.mjs draft.md
node scripts/check.mjs draft.md --variant en-GB
node scripts/check.mjs draft.md --format json
```

In Claude Code, which fills in this skill's folder for `${CLAUDE_SKILL_DIR}`, run it from any directory:

```bash
node "${CLAUDE_SKILL_DIR}/scripts/check.mjs" draft.md
```

Run it from this skill's folder, or run `npx -y github:vladtarrow/plainvoice check draft.md --lang en` from anywhere; either way it needs Node.js 18 or newer.

## What to return

- By default, the rewritten text only, with no preface and no sign-off.
- If the user asked for a review, a list of the tells found: the quoted words, where they occur (paragraph or line) and the fix.
- If a fact was unclear, or you left something unchanged on purpose, one short note at the end.

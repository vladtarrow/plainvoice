# How we moved the support team to async

Last spring our support team of nine stopped holding a daily stand-up. We replaced it with a shared doc that everyone updates before 10:00 their time. Nobody misses the meeting.

The doc has three headings: what I closed yesterday, what I'm stuck on, who I need. It takes about five minutes to fill in. On a bad day it takes twenty, and that is useful information too.

Two things went wrong at first. People wrote essays, so we capped each section at three lines. And the "stuck" section stayed empty for weeks, because admitting you're stuck in writing feels worse than mumbling it on a call. Maya, who leads the team, started posting her own blockers first. It took about a month before others did the same.

We measured one thing: median time to first reply on tickets. It went from 3 h 40 min to 2 h 55 min between March and June. I can't prove the doc caused that; we also hired one person in April.

Would I do it again? Yes, but I'd keep one live call a week. Some problems need a conversation, and a doc is a bad place to argue.

```bash
# The template lives in the repo; this block is code and is not checked.
cp templates/standup.md "notes/$(date +%F).md"
```

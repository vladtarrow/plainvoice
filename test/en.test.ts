import { describe, expect, test } from 'bun:test';
import { check } from '../src/engine';
import { findings, fixture, ids, pack, testRuleCases, type RuleCase } from './helpers';

const L = 'en';

describe('en fixtures', () => {
  test('the AI-style fixture scores low, with tells in several categories', () => {
    const r = check(fixture(L, 'ai.md'), pack(L));
    expect(r.score).toBeLessThan(40);
    expect(Object.values(r.byCategory).filter((n) => n > 0).length).toBeGreaterThanOrEqual(4);
  });

  test('the human fixture reads human', () => {
    const r = check(fixture(L, 'human.md'), pack(L));
    expect(r.score).toBeGreaterThanOrEqual(85);
    expect(r.findings.length).toBeLessThanOrEqual(1);
  });

  test('findings point at the right lines', () => {
    const f = findings(fixture(L, 'ai.md'), L);
    const at = (rule: string) => f.filter((x) => x.rule === rule).map((x) => x.line);
    expect(at('en.phrases.scene-setting-opener')).toEqual([3]);
    expect(at('en.phrases.importance-announcement')).toEqual([7]);
    expect(at('en.structures.staged-reveal')).toEqual([9]);
    expect(at('en.formatting.bold-lead-list')).toEqual([13]);
    expect(at('en.phrases.chatbot-leftover')).toEqual([21]);
  });
});

const CASES: RuleCase[] = [
  { rule: 'en.phrases.scene-setting-opener', hit: "In today's fast-paced digital landscape, teams struggle.", miss: 'Today the team shipped version 2.' },
  { rule: 'en.phrases.scene-setting-opener', hit: 'In an era where data is everywhere, privacy matters.' },
  { rule: 'en.phrases.importance-adjectives', hit: 'Testing is crucial. Reviews are pivotal.', miss: 'Testing is crucial.' },
  { rule: 'en.phrases.importance-announcement', hit: 'It’s worth noting that the API is slow.', miss: 'The API is slow: 900 ms per call.' },
  { rule: 'en.phrases.delve', hit: 'This guide delves into caching.', miss: 'This guide explains caching.' },
  { rule: 'en.phrases.dive-in', hit: "Let's dive in.", miss: 'We dove off the pier at noon.' },
  { rule: 'en.phrases.ornamental-metaphor', hit: 'The city is a rich tapestry of cultures.', miss: 'The city has 40 languages.' },
  { rule: 'en.phrases.crucial-role', hit: 'Caching plays a crucial role in speed.', miss: 'Caching cuts load time by half.' },
  { rule: 'en.phrases.landscape-navigate', hit: 'We help you navigate the complexities of tax law.', miss: 'We file your taxes.' },
  { rule: 'en.phrases.unlock-potential', hit: 'Unlock the full potential of your data.', miss: 'Query your data with SQL.' },
  { rule: 'en.phrases.journey', hit: 'Embark on a journey to better sleep.', miss: 'Sleep better with these three habits.' },
  { rule: 'en.phrases.buzzwords', hit: 'A seamless, robust platform.', miss: 'A robust bridge.' },
  { rule: 'en.phrases.intensifiers', hit: 'Truly vibrant, incredibly bustling streets.', miss: 'Busy streets.' },
  { rule: 'en.phrases.connectors', hit: 'Moreover, it is fast. Furthermore, it is cheap.', miss: 'It is fast. It is also cheap.' },
  { rule: 'en.phrases.wrap-up', hit: 'In conclusion, the plan works.', miss: 'The plan works.' },
  { rule: 'en.phrases.wrap-up', hit: 'Ultimately, it is your choice.' },
  { rule: 'en.phrases.chatbot-leftover', hit: 'I hope this helps!', miss: 'This helps with step 3.' },
  { rule: 'en.phrases.chatbot-leftover', hit: "Certainly! Here's the revised text." },
  { rule: 'en.phrases.chatbot-leftover', hit: 'As of my last knowledge update, the law was unchanged.' },
  { rule: 'en.phrases.help-offer', hit: "Don't hesitate to reach out with questions.", miss: 'Write to support@example.com with questions.' },
  { rule: 'en.phrases.puffery', hit: 'The hotel boasts a rooftop pool.', miss: 'The hotel has a rooftop pool.' },
  { rule: 'en.phrases.vague-quantity', hit: 'A wide range of tools and a plethora of options.', miss: 'Twelve tools and three options.' },
  { rule: 'en.phrases.when-it-comes-to', hit: 'When it comes to price, and when it comes to speed, it wins.', miss: 'It is cheaper and faster.' },
  { rule: 'en.structures.not-x-but-y', hit: "It's not just a tool, it's a movement.", miss: "It's a tool for tracking time." },
  { rule: 'en.structures.not-x-but-y', hit: 'Not only fast, but also cheap.' },
  { rule: 'en.structures.whether-youre', hit: "Whether you're a beginner or a seasoned pro, this course helps.", miss: 'This course is for people who have never written SQL.' },
  { rule: 'en.structures.from-x-to-y', hit: 'From startups to enterprises, everyone uses it.', miss: 'The train runs from Leeds to York.' },
  { rule: 'en.structures.staged-reveal', hit: 'We rewrote the parser. The result? Twice the speed.', miss: 'We rewrote the parser and it runs twice as fast.' },
  { rule: 'en.structures.heres-the-thing', hit: "Here's the thing: nobody reads manuals.", miss: 'Nobody reads manuals.' },
  { rule: 'en.structures.thats-where', hit: "That's where Ledgerly comes in.", miss: 'Ledgerly sends the reminders.' },
  { rule: 'en.structures.ready-to', hit: 'Ready to grow your list? Sign up below.', miss: 'Sign up below when you are ready to start.' },
  { rule: 'en.structures.ing-tail', hit: 'Sales rose 4%, highlighting the importance of pricing.', miss: 'Sales rose 4% after the price cut.' },
  { rule: 'en.structures.simple-colon', hit: 'The answer is simple: test earlier.', miss: 'Test earlier.' },
  { rule: 'en.structures.lets', hit: "Let's take a closer look at the numbers.", miss: 'The numbers are below.' },
  { rule: 'en.structures.imagine-opener', hit: 'Imagine a world where invoices pay themselves.', miss: 'Invoices are paid on day 30.' },
  { rule: 'en.structures.imagine-opener', hit: 'Have you ever wondered why bread rises?' },
  { rule: 'en.structures.no-x-no-y', hit: 'No fluff. No filler. Just results.', miss: 'No, we do not ship on Sundays.' },
  { rule: 'en.structures.one-line-closer', hit: 'We grew 300% in a year. Let that sink in.', miss: 'We grew 300% in a year.' },
  { rule: 'en.structures.triads', hit: 'Fast, cheap, and simple. Clear, bold, and honest. Quick, quiet, and safe.', miss: 'Fast, cheap, and simple.' },
  { rule: 'en.punctuation.ellipsis-suspense', hit: 'And then... Nothing happened. We waited... The end.', miss: 'Wait for the build...' },
  { rule: 'en.register.hedge-stack', hit: 'This may potentially reduce costs.', miss: 'This may reduce costs.' },
  { rule: 'en.register.sycophancy', hit: "That's a great question! The limit is 10 MB.", miss: 'The limit is 10 MB.' },
  { rule: 'en.register.announcement-gush', hit: "I'm thrilled to announce our new office in Lyon.", miss: 'We opened an office in Lyon.' },
  { rule: 'en.register.inflated-verbs', hit: 'Utilize the form in order to apply.', miss: 'Use the form to apply.' },
  { rule: 'en.register.corporate', hit: "Let's circle back and touch base next week.", miss: 'Call me on Tuesday.' },
  { rule: 'en.quotes.straight-and-curly', hit: 'He said “yes” and “no” but then "maybe".', miss: 'He said “yes” and “no”.' },
  { rule: 'en.quotes.apostrophes', hit: "It’s fine, it’s done, but it's late.", miss: 'It’s fine, it’s done.' },
  { rule: 'en.quotes.us-punctuation', hit: 'She called it “done”. Then left.', miss: 'She called it “done.” Then left.', variant: 'en-US' },
  { rule: 'en.variants.us-uk-spelling', hit: 'The colour of the centre and the favourite color.', miss: 'The colour of the centre.' },
  { rule: 'en.variants.us-uk-spelling', hit: 'Pick a colour.', variant: 'en-US' },
  { rule: 'en.variants.ize-ise', hit: 'We organised it and then optimized it twice, optimized.', miss: 'We organised it and optimised it.' },
  { rule: 'en.phrases.ease-promise', hit: 'Connect your account in just a few clicks.', miss: 'Connect your account in the settings page.' },
  { rule: 'en.phrases.scholarly-filler', hit: 'This report sheds light on a multifaceted issue.', miss: 'This report describes the problem.' },
  { rule: 'en.phrases.unsourced-authority', hit: 'Studies show that remote workers are happier.', miss: 'A 2024 survey of 300 staff found remote workers happier.' },
  { rule: 'en.phrases.uplift-closer', hit: 'The pilot ends in May. Only time will tell.', miss: 'The pilot ends in May.' },
  { rule: 'en.phrases.email-padding', hit: 'I wanted to take a moment to share the agenda.', miss: 'The agenda is attached.' },
  { rule: 'en.phrases.placeholder', hit: 'Best regards, [Your Name]', miss: 'See [the guide](https://example.com) for details.' },
  { rule: 'en.phrases.list-signposts', hit: 'First and foremost, back up your data.', miss: 'First, back up your data.' },
  { rule: 'en.structures.denial-pair', hit: "It's not a budget problem. It's a priorities problem.", miss: "It's not ready yet. We ship on Friday." },
  { rule: 'en.rhythm.paragraph-moral', hit: "The bakery has opened at 6 every day since 1988. It's a reminder that consistency wins.", miss: 'The bakery has opened at 6 every day since 1988.' },
  { rule: 'en.punctuation.colon-reveal', hit: 'The secret: consistency.', miss: 'The secret ingredient is time.' },
  { rule: 'en.punctuation.parenthetical-teaser', hit: 'Why your builds are slow (and how to fix them)', miss: 'Why your builds are slow, with three fixes' },
  { rule: 'en.register.support-script', hit: 'I sincerely apologize for any inconvenience this may have caused.', miss: "I'm sorry the export failed." },
  { rule: 'en.register.unsolicited-caveat', hit: "Bake for 25 minutes. It's always a good idea to consult a nutritionist.", miss: 'Bake for 25 minutes.' },
  { rule: 'en.register.reflexive-balance', hit: 'Both have their strengths, and the best choice depends on your specific needs.', miss: 'Tool A is cheaper; choose Tool B if you need audit logs.' },
  { rule: 'en.quotes.us-punctuation', hit: 'The box was marked "fragile". Then it fell.', miss: 'The box was marked "fragile." Then it fell.', variant: 'en-US' },
  { rule: 'en.variants.us-uk-vocabulary', hit: "Whilst we waited, we've gotten three quotes and gotten a refund.", miss: "We've got three quotes in the past fortnight." },
  { rule: 'en.variants.us-uk-vocabulary', hit: 'I left my cell phone at home.', variant: 'en-GB' },
  { rule: 'en.variants.title-periods', hit: 'Dear Mr. Hale, I spoke to Dr Lund and Mr Smith.', miss: 'Dear Mr Hale, I spoke to Dr Lund.' },
  { rule: 'en.variants.title-periods', hit: 'Dear Mr. Hale,', variant: 'en-GB' },
  { rule: 'en.formatting.title-case-small-words', hit: '## Key Benefits Of Our Approach', miss: '## Benefits of our approach' },
  { rule: 'en.formatting.title-case-small-words', hit: '## Getting Started With The Tool And Its Plugins', miss: '## Getting Started With Fernlog' },
  { rule: 'en.formatting.takeaways-label', hit: 'Thanks for reading.\n\n**Key takeaways:**\n\n- Ship early', miss: 'The key takeaway from March was simple enough.' },
  { rule: 'en.formatting.gerund-heading', hit: '## Unlocking Better Sleep', miss: '## Sleep better' },
  { rule: 'en.formatting.subtitle-heading', hit: '# Docker: A Complete Guide for Beginners', miss: '# Docker for beginners' },
  { rule: 'en.formatting.takeaways-heading', hit: '## Key Takeaways', miss: '## Results' },
];

describe('en rules', () => {
  testRuleCases(L, CASES);
});

describe('en built-in checks', () => {
  test('uniform sentence lengths', () => {
    const t = 'The tool helps teams share files fast. It also tracks every change made there. Users can comment on any document quickly. The platform connects with many common services.';
    expect(ids(t, L)).toContain('en.rhythm.uniform-sentences');
    expect(ids('It broke. We spent the whole of Tuesday afternoon finding out that a config flag had flipped during the upgrade. Fixed now. The patch is in 2.3.1.', L)).not.toContain('en.rhythm.uniform-sentences');
  });
  test('repeated openers', () => {
    expect(ids('We plan. We build. We ship. Then we rest.', L)).toContain('en.rhythm.repeated-openers');
  });
  test('connector chains', () => {
    expect(ids('However, it is slow. Moreover, it is costly. Therefore, we stopped. It was May.', L)).toContain('en.rhythm.connector-chain');
  });
  test('dash habit', () => {
    const t = 'It works — mostly. The API — the old one — is slow. Fixes — soon.';
    expect(ids(t, L)).toContain('en.punctuation.dash-habit');
    expect(ids('It works — mostly. The rest of this long paragraph has no dashes at all and goes on for a while about other things entirely, with many more words.', L)).not.toContain('en.punctuation.dash-habit');
  });
  test('bold sprinkled through prose', () => {
    expect(ids('A **fast**, **cheap**, **simple** and **safe** tool.', L)).toContain('en.formatting.bold-sprinkle');
  });
  test('emoji bullets', () => {
    expect(ids('- 🚀 Fast\n- ✅ Safe', L)).toContain('en.formatting.emoji-bullets');
    expect(ids('- Fast\n- Safe', L)).not.toContain('en.formatting.emoji-bullets');
  });
  test('exclamations', () => {
    expect(ids('Great! Amazing! Wow! Done.', L)).toContain('en.punctuation.exclamations');
  });
});

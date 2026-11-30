# English AI-writing tells

This catalog lists the patterns that make English prose read as machine-written, in eight sections. Treat each entry as a hint: most tells are harmless once, and what gives a text away is a cluster of different tells in one passage, or the same one repeated. The "Fine when" lines mark the common false positives, so read them before changing anything.

<a id="phrases"></a>
## Stock phrases

Words and set phrases that chat models overuse. Each entry groups related phrases; match them without regard to case, and allow for small changes in wording and tense.

### "Delve" and "deep dive"

- **Pattern:** "delve into"; "delve deeper into"; "let's delve into"; "take a deep dive into"; "dive deep into"
- **Why it stands out:** "Delve" was a rare, bookish verb until chat models made it a default. It now turns up in openers and transitions where a person would write "look at" or nothing at all.
- **Instead:** Say what the text examines, or start examining it.
- **Example:** ✗ In this post, we'll delve into what caused the March outage. → ✓ This post explains what caused the March outage.
- **Fine when:** It is used once in fiction, or in the literal sense of searching ("she delved into her bag for a pen").
- **Checker rule:** `en.phrases.delve`, `en.phrases.dive-in`

### Ceremonial nouns

- **Pattern:** "a testament to"; "a rich tapestry of"; "in the realm of"; "the ever-evolving landscape of"; "the cornerstone of"
- **Why it stands out:** These nouns add ceremony to ordinary facts. "Landscape" and "realm" stand in for "field" or "market," while "testament" and "tapestry" make a plain observation sound like a eulogy.
- **Instead:** Name the actual thing (the market, the industry, the town's mix of cultures), or state the evidence the noun was gesturing at.
- **Example:** ✗ The festival is a testament to the town's rich tapestry of cultures. → ✓ The festival brings together the town's many cultures.
- **Fine when:** "Landscape" means terrain or page orientation, "realm" is a kingdom in a fantasy novel, or "testament" is a will.
- **Checker rule:** `en.phrases.ornamental-metaphor`, `en.phrases.landscape-navigate`

### Quest verbs

- **Pattern:** "navigate the complexities of"; "embark on a journey"; "unlock the full potential of"; "elevate your"; "harness the power of"
- **Why it stands out:** These verbs turn ordinary tasks into adventures. "Navigate" now attaches to anything difficult, such as tax forms or grief, and "unlock" to anything that might improve.
- **Instead:** Use the plain verb (handle, start, use, improve) or the specific one the context calls for (file, book, repair).
- **Example:** ✗ Our guide helps you navigate the complexities of freelance taxes. → ✓ Our guide explains how freelancers file their taxes.
- **Fine when:** The sense is literal: steering a ship, moving through a site's menus, unlocking a phone or a door.
- **Checker rule:** `en.phrases.unlock-potential`, `en.phrases.journey`, `en.phrases.landscape-navigate`, `en.formatting.gerund-heading`

### Consulting verbs

- **Pattern:** "leverage" as a verb; "foster a culture of"; "streamline your workflow"; "utilize"; "facilitate"
- **Why it stands out:** These verbs hide who does what. Outside a consulting deck they read as filler, and "utilize" nearly always means "use."
- **Instead:** For "leverage" and "utilize," write "use"; for "foster," write "encourage" or "build"; for "facilitate," write "run" or "help with." Otherwise name the concrete action.
- **Example:** ✗ We leverage client feedback to foster stronger partnerships. → ✓ We use client feedback to build stronger partnerships.
- **Fine when:** "Leverage" is the finance term for borrowed money, or "foster" refers to foster care.
- **Checker rule:** `en.phrases.buzzwords`, `en.register.inflated-verbs`, `en.register.corporate`

### Hype adjectives

- **Pattern:** "seamless"; "robust"; "cutting-edge"; "state-of-the-art"; "game-changer"
- **Why it stands out:** Every product in machine copy is "seamless" and "robust," so the words carry no information, and readers start to discount the claims around them.
- **Instead:** State the property that would earn the adjective, such as what connects to what or how often it fails. If the text has no such fact, drop the adjective.
- **Example:** ✗ Our cutting-edge platform offers seamless integration with your existing tools. → ✓ The platform works with the tools you already use.
- **Fine when:** The word has a defined meaning in the field: "robust" in statistics ("robust to outliers") or "state of the art" in a paper's review of earlier work.
- **Checker rule:** `en.phrases.buzzwords`, `en.phrases.puffery`

### Ease promises

- **Pattern:** "Simply run"; "effortless"; "hassle-free"; "in just a few clicks"; "It's that simple!"
- **Why it stands out:** Machine copy promises that every task is easy, usually with nothing to back the claim. A reader who gets stuck after being told a step was simple feels talked down to.
- **Instead:** Describe the steps and let the reader judge the effort. If the text gives a measure, such as the setup time, state it.
- **Example:** ✗ Simply connect your account and enjoy effortless, hassle-free reporting. → ✓ Connect your account to start reporting.
- **Checker rule:** `en.phrases.ease-promise`

### Scholarly filler

- **Pattern:** "sheds light on"; "a multifaceted issue"; "a nuanced understanding"; "the intricate interplay between"; "a comprehensive overview"
- **Why it stands out:** Report and essay text from models borrows the surface of academic writing. The words promise depth that the next sentence rarely delivers.
- **Instead:** Say what the study or argument found, and let the findings show how complicated the subject is.
- **Example:** ✗ This comprehensive report sheds light on the multifaceted challenges facing rural clinics. → ✓ This report describes the challenges rural clinics face.
- **Checker rule:** `en.phrases.scholarly-filler`

### Brochure descriptors

- **Pattern:** "nestled in the heart of"; "boasts"; "vibrant"; "a hidden gem"; "steeped in history"
- **Why it stands out:** Travel, food and property text from models reuses the same postcard words for every place, so a hill town and a shopping mall end up sounding alike.
- **Instead:** Keep the facts the descriptors were decorating, such as where the place is and what is there.
- **Example:** ✗ Nestled in the heart of the old town, the café boasts a vibrant atmosphere. → ✓ The café is in the middle of the old town and is a lively place.
- **Fine when:** "Boasts" is ironic, or "vibrant" describes a color.
- **Checker rule:** `en.phrases.intensifiers`, `en.phrases.puffery`

### Era openers

- **Pattern:** "In today's fast-paced world"; "In today's digital age"; "In an ever-changing world"; "Now more than ever"; "In recent years, X has become increasingly"
- **Why it stands out:** The opener postpones the point and would fit at the top of any article on any subject.
- **Instead:** Start with the fact, the problem or the news. If change over time matters, give the dates.
- **Example:** ✗ In today's fast-paced world, many parents struggle to find time to cook. → ✓ Many parents struggle to find time to cook.
- **Fine when:** The text goes on to describe a real change with dates ("Until 2019, the council printed and mailed this report").
- **Checker rule:** `en.phrases.scene-setting-opener`

### Signposts and topic framers

- **Pattern:** "It's important to note that"; "It's worth noting that"; "Notably,"; "When it comes to"; "In terms of"
- **Why it stands out:** A signpost asks the reader to care instead of giving a reason to, and a framer announces a topic before saying anything about it. Models put both in front of routine details, paragraph after paragraph.
- **Instead:** Delete the signpost and state the fact; if the fact really matters, say what happens when the reader ignores it. Make the topic the subject of the sentence.
- **Example:** ✗ It's important to note that the discount code expires on Friday. → ✓ The discount code expires on Friday.
- **Fine when:** A document flags one real hazard ("Note: this command deletes the branch"), or "in terms of" introduces a measure ("in terms of cost per user").
- **Checker rule:** `en.phrases.importance-announcement`, `en.phrases.when-it-comes-to`, `en.phrases.connectors`

### "Plays a crucial role"

- **Pattern:** "plays a crucial role in"; "plays a vital role in"; "plays a pivotal role in"; "is a key factor in"; "lies at the heart of"
- **Why it stands out:** The frame asserts importance without saying what the thing does.
- **Instead:** Replace the frame with the verb it was hiding.
- **Example:** ✗ Mentors play a crucial role in helping new nurses settle in. → ✓ Mentors help new nurses settle in.
- **Fine when:** The text compares contributions and the size of each is the point ("the tariff played a larger role than the exchange rate").
- **Checker rule:** `en.phrases.crucial-role`, `en.phrases.importance-adjectives`

### Intensifiers

- **Pattern:** "truly"; "incredibly"; "genuinely"; "deeply"; "significantly" with no figure
- **Why it stands out:** Models stack intensifiers on neutral claims. "Truly" and "genuinely" try to sound sincere and have the opposite effect.
- **Instead:** Cut the intensifier. If the claim needs strength, give the measure the text already has.
- **Example:** ✗ We're incredibly proud of this genuinely useful update. → ✓ We're proud of this useful update.
- **Fine when:** "Significantly" reports a statistical test, or the intensifier sits inside quoted speech.
- **Checker rule:** `en.phrases.intensifiers`

### Padded quantities

- **Pattern:** "a myriad of"; "a plethora of"; "a wide range of"; "a variety of"; "countless"
- **Why it stands out:** Models swap counts for vague abundance, which sounds generous and says nothing.
- **Instead:** Give the number if the text has one; otherwise "many" or "several" will do.
- **Example:** ✗ The update offers a wide range of powerful features. → ✓ The update adds many powerful features.
- **Checker rule:** `en.phrases.vague-quantity`

### Formal transitions and list signposts

- **Pattern:** "Moreover,"; "Furthermore,"; "Additionally,"; "First and foremost,"; "Another important factor to consider is" (a rough flag: two or more sentence-initial connectors in one paragraph)
- **Why it stands out:** Machine prose opens every second sentence with a connector, as if readers could not follow a sequence of facts without one, and it ranks list items without saying why they rank.
- **Instead:** Drop most of them. Join short sentences with "and" or "but," and start each point with its content.
- **Example:** ✗ The app is fast. Moreover, it is free. Additionally, it works offline. → ✓ The app is fast and free, and it works offline.
- **Fine when:** A formal argument uses one or two to mark a new line of reasoning.
- **Checker rule:** `en.phrases.connectors`, `en.phrases.list-signposts`, `en.rhythm.connector-chain`

### Announcing openers

- **Pattern:** "Let's dive in"; "Let's break it down"; "Let's take a closer look at"; "Without further ado"; "In this article, we will explore"
- **Why it stands out:** The sentence promises content instead of delivering it, usually right before the content would have started anyway.
- **Instead:** Delete it and begin with the first point.
- **Example:** ✗ Let's dive into the three settings that matter most. → ✓ Three settings matter most.
- **Checker rule:** `en.phrases.dive-in`, `en.structures.lets`

### Fake-casual hooks

- **Pattern:** "Here's the thing:"; "Here's the kicker:"; "But here's the catch:"; "Let that sink in."; "Spoiler alert:"
- **Why it stands out:** It imitates a speaker leaning across the table. In print it delays the point, and it now opens posts on every subject.
- **Instead:** State the point. If it is surprising, the fact will carry the surprise.
- **Example:** ✗ Here's the thing: most users never open the settings page. → ✓ Most users never open the settings page.
- **Checker rule:** `en.structures.heres-the-thing`, `en.structures.one-line-closer`, `en.structures.thats-where`

### Unsourced authority

- **Pattern:** "Experts agree that"; "Studies show that"; "Research suggests that"; "It is widely recognized that"; "Many believe that"
- **Why it stands out:** The phrase sounds like evidence and needs no source, so models use it to lend weight to any claim.
- **Instead:** Name the source if the text gives one. If it does not, keep the wording and flag the missing citation; never supply one.
- **Example:** ✗ Experts agree that the new layout cuts costs, as the council's 2024 review found. → ✓ The council's 2024 review found that the new layout cuts costs.
- **Fine when:** A citation follows in the same sentence or the next.
- **Checker rule:** `en.phrases.unsourced-authority`

### Summary closers

- **Pattern:** "In conclusion,"; "In summary,"; "Ultimately,"; "At the end of the day,"; "All in all,"
- **Why it stands out:** Models end nearly every answer with a signpost and a recap of what the reader has just read.
- **Instead:** End on the last real point, a next step or a date. Cut the recap in anything shorter than a page.
- **Example:** ✗ The fix ships on June 4. At the end of the day, clear communication is what matters most. → ✓ The fix ships on June 4.
- **Fine when:** An exam essay format asks for a labeled conclusion, or "ultimately" means "after a long process" ("Ultimately, the board voted no").
- **Checker rule:** `en.phrases.wrap-up`

### Uplift closers

- **Pattern:** "The future is bright"; "The possibilities are endless"; "paving the way for"; "Only time will tell"; "exciting times lie ahead"
- **Why it stands out:** A burst of vague optimism gets tacked onto informative text, usually as its last sentence.
- **Instead:** End with the concrete next event the text mentions, or stop at the last fact.
- **Example:** ✗ The pilot runs until May. As the program grows, the possibilities are endless. → ✓ The pilot runs until May.
- **Checker rule:** `en.phrases.uplift-closer`, `en.structures.one-line-closer`

### Email padding

- **Pattern:** "I hope this email finds you well"; "I wanted to take a moment to"; "After careful consideration,"; "I've gone ahead and"; "Please don't hesitate to reach out"
- **Why it stands out:** Each phrase is polite on its own, but models put all of them in every message, so the one useful sentence ends up buried in the middle.
- **Instead:** Open with the reason for writing, and close with the one thing the reader should do, if there is one.
- **Example:** ✗ I hope this email finds you well! I wanted to take a moment to let you know that the invoice is attached. → ✓ The invoice is attached.
- **Fine when:** A short, warm opener suits the relationship. One is fine; a stack of them is the tell.
- **Checker rule:** `en.phrases.email-padding`, `en.phrases.chatbot-leftover`, `en.phrases.help-offer`

### Chatbot openers

- **Pattern:** "Certainly!"; "Great question!"; "Sure! Here's"; "I'd be happy to help"; "Here's a revised version of your"
- **Why it stands out:** The model's reply to the prompt has leaked into the text the user meant to paste somewhere else.
- **Instead:** Delete it. The text starts with its own first line.
- **Example:** ✗ Certainly! Here's a polished version of your email: Dear Ms. Okafor, → ✓ Dear Ms. Okafor,
- **Fine when:** A person answers a colleague in chat ("Sure, I'll send it"). "Great question!" remains a tell even there.
- **Checker rule:** `en.phrases.chatbot-leftover`, `en.phrases.help-offer`

### Chatbot closers and disclaimers

- **Pattern:** "I hope this helps!"; "Let me know if you'd like any changes"; "As an AI language model"; "As of my last knowledge update"; "[Your Name]" and other unfilled brackets
- **Why it stands out:** Assistant sign-offs, knowledge-cutoff notes and template slots show that the text left a chat window without an edit.
- **Instead:** Delete sign-offs and disclaimers. Fill a placeholder only with a value the user gave; otherwise leave it in place and point it out.
- **Example:** ✗ The rollout starts on March 3. I hope this helps! Let me know if you need anything else. → ✓ The rollout starts on March 3.
- **Fine when:** A person ends a real email with one specific offer ("Let me know if Tuesday doesn't work").
- **Checker rule:** `en.phrases.chatbot-leftover`, `en.phrases.help-offer`, `en.phrases.placeholder`

### Empty praise

- **Pattern:** "a must-read"; "an invaluable resource"; "truly inspiring"; "Kudos to the team for"; "a masterclass in"
- **Why it stands out:** It is praise with no reason attached. Models add it to reviews, posts and replies to sound warm, and it reads as flattery.
- **Instead:** Say what was good, using details the text already contains, or cut the praise.
- **Example:** ✗ This guide is an invaluable resource and a must-read for every new manager. → ✓ Every new manager should read this guide.
- **Checker rule:** `en.phrases.puffery`, `en.phrases.intensifiers`

<a id="structures"></a>
## Sentence structures

Sentence shapes that models fall back on. Most are normal English once; the signal is the same shape repeated, or several of these shapes in one paragraph.

### "Not just X, but Y"

- **Pattern:** "not just X, but Y"; "not only X but also Y"; "more than just a"; "isn't just about X, it's about Y"; "X is only the beginning"
- **Why it stands out:** The frame inflates Y by pretending X was the expected limit. Models use it so often that readers hear the formula before the content.
- **Instead:** State Y directly, and mention X only if the contrast carries information.
- **Example:** ✗ The course isn't just about coding; it's about learning to think like an engineer. → ✓ The course teaches coding and how to think like an engineer.
- **Fine when:** It lists two real items, once ("The fee covers not only the exam but also one retake").
- **Checker rule:** `en.structures.not-x-but-y`

### "It's not X, it's Y"

- **Pattern:** "It's not X, it's Y."; "This isn't X. It's Y."; "X isn't the problem. Y is."; "It's less about X and more about Y"
- **Why it stands out:** It denies a claim nobody made so that the real claim sounds like a revelation. With two or three in a text, it reads like a slogan generator.
- **Instead:** Make the positive claim. Keep the denial only when someone in the text holds the view being denied.
- **Example:** ✗ It's not a budget problem. It's a priorities problem. → ✓ The money is there; the problem is how it is prioritized.
- **Fine when:** The text answers an objection it has just stated.
- **Checker rule:** `en.structures.not-x-but-y`, `en.structures.denial-pair`

### Reflex triads

- **Pattern:** three adjectives ("fast, secure, and reliable"); three abstract nouns ("innovation, collaboration and growth"); three verbs ("learn, grow, and thrive"); three parallel clauses in a row
- **Why it stands out:** Models group in threes by default, and the third item is often there for cadence rather than content. Two or more triads in one paragraph are a strong signal.
- **Instead:** Keep the items that carry information. Two items are fine, and so are four if all four are real.
- **Example:** ✗ The new checkout is fast, simple, and seamless. → ✓ The new checkout is fast and simple.
- **Fine when:** The three items are distinct facts, such as three named cities or three steps that really happen.
- **Checker rule:** `en.structures.triads`

### Staged reveals

- **Pattern:** "The result?"; "The answer?"; "The catch?"; "The best part?"; or any short question answered by a fragment in the next sentence
- **Why it stands out:** The writer sets up a drumroll for a fact that needs none. It is the signature move of machine-written social posts.
- **Instead:** Put the result in the sentence that leads to it.
- **Example:** ✗ We cut the sign-up form from 12 fields to 5. The result? Sign-ups rose 30%. → ✓ We cut the sign-up form from 12 fields to 5, and sign-ups rose 30%.
- **Checker rule:** `en.structures.staged-reveal`

### Rhetorical question openers

- **Pattern:** "Have you ever wondered...?"; "Ever felt like...?"; "What if I told you...?"; "Struggling to...?"; "Looking for a way to...?"
- **Why it stands out:** The question pretends to read the reader's mind and delays the first fact. Machine-written blog posts and ads open this way by default.
- **Instead:** Open with the statement the question was hinting at.
- **Example:** ✗ Have you ever wondered why your sourdough won't rise? → ✓ This post explains why sourdough sometimes won't rise.
- **Fine when:** The genre is a quiz or an FAQ, or the text answers the question with data straight away.
- **Checker rule:** `en.structures.imagine-opener`, `en.structures.ready-to`

### "Whether you're a X or a Y"

- **Pattern:** "Whether you're a seasoned pro or just starting out"; "Whether you're a student or a CEO"; "Whether you're looking to X or Y"; "beginners and experts alike"
- **Why it stands out:** It claims the text serves everyone, which tells the reader it was written for no one in particular.
- **Instead:** Name the actual audience, or drop the clause.
- **Example:** ✗ Whether you're a seasoned developer or just starting out, this tutorial will help you master Git. → ✓ This tutorial teaches Git to developers at any level.
- **Fine when:** The text offers separate paths for each group ("If you're new, start with part 1; if you've used Git before, skip to part 3").
- **Checker rule:** `en.structures.whether-youre`

### "From X to Y" ranges

- **Pattern:** "from startups to Fortune 500 companies"; "from beginners to experts"; "from boardrooms to classrooms"; "from X and Y to Z"
- **Why it stands out:** The two ends do not mark a real scale, so the range only says "many kinds." Models use it to sound broad.
- **Instead:** List the cases the text actually names, or say "many" plainly.
- **Example:** ✗ From small cafés to global hotel chains, businesses everywhere rely on our booking software. → ✓ Our booking software is used by businesses of every size, including small cafés and global hotel chains.
- **Fine when:** The ends define a true span of time, price or quantity ("from 9 a.m. to 5 p.m.," "from $10 to $40").
- **Checker rule:** `en.structures.from-x-to-y`

### Participle tails

- **Pattern:** a comma, then highlighting, underscoring, showcasing, reflecting or ensuring, then an abstract noun phrase: ", highlighting the importance of"; ", underscoring its commitment to"; ", ensuring a smooth transition"
- **Why it stands out:** The tail attaches an interpretation to a fact, often one the sentence has not earned, and models end sentence after sentence this way.
- **Instead:** Cut the tail if it only restates the fact as a virtue. If it carries a claim the author wants, give the claim its own clause.
- **Example:** ✗ The city added 40 bus routes, highlighting its commitment to sustainable transport. → ✓ The city added 40 bus routes as part of its push for sustainable transport.
- **Fine when:** The participle reports a real second action by the same subject ("She left the meeting, taking the files with her").
- **Checker rule:** `en.structures.ing-tail`

### Copula avoidance

- **Pattern:** "serves as"; "stands as"; "acts as"; "functions as"; "represents" (where a plain "is" or "has" would do)
- **Why it stands out:** Models avoid plain "is" and "has," which makes simple statements sound like the text on a plaque.
- **Instead:** Use "is," "are" or "has."
- **Example:** ✗ The library serves as a hub for the community and offers over 20,000 titles. → ✓ The library is a community hub with over 20,000 titles.
- **Fine when:** Something really fills a role it was not built for ("The old church now serves as a concert hall").

### Nominal and passive habits

- **Pattern:** "the implementation of"; "make a decision"; "conduct an analysis of"; "It is recommended that"; "Consideration should be given to"
- **Why it stands out:** Verbs turned into nouns, and passives with no agent, make the text abstract and hide who acts. Models use both to sound formal.
- **Instead:** Use the verb, and name the actor when the text knows who it is.
- **Example:** ✗ It is recommended that a review of the policy be conducted by the team. → ✓ The team should review the policy.
- **Fine when:** The actor is unknown or beside the point ("The bridge was built in 1932"), or the field expects the passive, as many methods sections do.

### "This ensures" summaries

- **Pattern:** a sentence that opens with "This ensures that"; "This allows"; "This means that"; "This highlights"; "This underscores"
- **Why it stands out:** A bare "this" points back at the whole previous sentence and then claims a benefit for it. Two in a paragraph read as padding.
- **Instead:** Join it to the sentence it explains, or name what "this" refers to.
- **Example:** ✗ The tool checks each file before upload. This ensures that errors are caught early. → ✓ The tool checks each file before upload, so errors are caught early.

### Benefit frames

- **Pattern:** "By leveraging X, you can Y"; "allows you to"; "enables users to"; "empowers teams to"; "helps you to"
- **Why it stands out:** Instead of saying what the product or step does, the sentence describes the reader being enabled to do something. Docs and landing pages written by models are full of it.
- **Instead:** Say what happens: "X does Y," "With X, you can Y," or an imperative.
- **Example:** ✗ This feature allows users to export reports in PDF format. → ✓ You can export reports as PDFs.

<a id="rhythm"></a>
## Rhythm

Rhythm tells show across a paragraph rather than in one phrase. A checker can measure some of them, such as the spread of sentence lengths and repeated openers; the rest need a reader.

### Even sentence length

- **Pattern:** five or more sentences in a row of roughly the same length, often 15 to 25 words each, with no short sentence and no long one (a rough flag: every sentence in the paragraph within about five words of the paragraph's average)
- **Why it stands out:** Human prose varies, and a four-word sentence sits next to a forty-word one. Machine prose hums at one length.
- **Instead:** Merge some sentences, split others, and let one be short where the content allows it.
- **Example:** ✗ The new policy starts in June. Staff will be trained in May. Managers will approve all requests. HR will track the results monthly. → ✓ The new policy starts in June, after staff are trained in May. Managers will approve all requests, and HR will track the results monthly.
- **Fine when:** It is a numbered procedure or a legal clause, where even sentences help.
- **Checker rule:** `en.rhythm.uniform-sentences`

### Identical paragraph shapes

- **Pattern:** every paragraph three or four sentences long and built the same way (claim, explanation, example, wrap-up); sections of near-equal length under every heading
- **Why it stands out:** The template shows by the second paragraph, and the reader starts predicting each next sentence.
- **Instead:** Let paragraphs differ in length and order. Some points need one sentence and some need eight.
- **Example:** ✗ Three four-sentence paragraphs, each ending "This makes it an ideal choice for..." → ✓ One sentence for the simple point, and a longer paragraph for the point that needs evidence.
- **Checker rule:** `en.rhythm.uniform-paragraphs`

### A moral at the end of every paragraph

- **Pattern:** a closing sentence in each paragraph that states the lesson: "This shows that..."; "It's a reminder that..."; "And that's what makes X so special."; "In the end, it's all about Y."
- **Why it stands out:** Each paragraph tells the reader what to think of it, so the whole text sounds like a sermon.
- **Instead:** End on the last fact or detail. Keep at most one stated lesson, where the piece needs it.
- **Example:** ✗ The bakery has opened at 6 a.m. every day since 1988. It's a reminder that consistency is the secret ingredient. → ✓ The bakery has opened at 6 a.m. every day since 1988.
- **Fine when:** It is an opinion piece, and the moral is the author's actual argument, stated once.
- **Checker rule:** `en.rhythm.paragraph-moral`

### Repeated sentence openers

- **Pattern:** three or more sentences in a row, or the first sentences of several paragraphs, that start with the same word or frame: "This..."; "By..."; "With..."; "It is..."; "Imagine..."
- **Why it stands out:** The repeated opener makes the structure audible and is easy to spot even when skimming.
- **Instead:** Vary the openings, mostly by putting the subject first and dropping the frames.
- **Example:** ✗ With the app, you can book. With one tap, you can pay. With real-time alerts, you'll never miss a train. → ✓ You can book in the app and pay with one tap, and real-time alerts mean you won't miss your train.
- **Checker rule:** `en.rhythm.repeated-openers`

### One-line closers

- **Pattern:** a final paragraph of one short sentence: "And that changes everything."; "That's the power of X."; "Simple as that."; "The choice is yours."; "Now it's your turn."
- **Why it stands out:** It reaches for a mic-drop ending the content has not set up. Machine-written posts end this way so often that readers skip the line.
- **Instead:** End on the last sentence that says something.
- **Example:** ✗ The team shipped the fix in two days. And that's what real teamwork looks like. → ✓ The team shipped the fix in two days.
- **Checker rule:** `en.structures.one-line-closer`

### Staccato fragment runs

- **Pattern:** three or more verbless fragments in a row: "No fluff. No filler. Just results."; "Faster. Smarter. Better."; "One app. Every device. Zero hassle."
- **Why it stands out:** The device comes from ad copy, and in ordinary prose it sounds like a movie trailer.
- **Instead:** Write one sentence with a verb that says what the reader gets.
- **Example:** ✗ No contracts. No hidden fees. Just great coffee. → ✓ You get great coffee with no contract and no hidden fees.
- **Checker rule:** `en.structures.no-x-no-y`

<a id="punctuation"></a>
## Punctuation

English punctuation tells are mostly about frequency, so count before acting. One dash on a page is normal; one in every sentence is a tell.

### Em-dash habit

- **Pattern:** em dashes (—) in most paragraphs, often two or three per paragraph; a dash before a punchline ("It's fast — really fast."); paired dashes around asides that commas would handle (a rough flag: more than one dash per 150 words, or dashes in more than half the paragraphs)
- **Why it stands out:** Models use the dash as an all-purpose joint. Writers reach for it now and then, while machine text averages one every few sentences, in both the closed form (word—word) and the spaced form (word — word).
- **Instead:** Use a comma, a colon, parentheses or a period. Keep a dash only where an aside really interrupts the sentence.
- **Example:** ✗ The update — released last week — finally fixes the login bug. → ✓ The update released last week finally fixes the login bug.
- **Fine when:** It appears once or twice in a long text, or marks an interruption in dialogue. An en dash in a range (pages 10–20, 2019–2024) is a different mark and correct.
- **Checker rule:** `en.punctuation.dash-habit`

### Colon reveals

- **Pattern:** a short setup, a colon, then the payoff: "The secret: consistency."; "One word: trust."; "The verdict: it works."; "Here's what we learned:"
- **Why it stands out:** The colon builds suspense for an ordinary fact, the same move as the staged question.
- **Instead:** Write a full sentence with a verb.
- **Example:** ✗ The reason we switched vendors: cost. → ✓ We switched vendors because of cost.
- **Fine when:** The colon introduces a list, a quotation, a definition or a label, or separates hours from minutes.
- **Checker rule:** `en.punctuation.colon-reveal`, `en.structures.simple-colon`

### Exclamation marks in work writing

- **Pattern:** exclamation marks in emails, documentation, reports and professional posts, often one per paragraph: "Exciting news!"; "Let's go!"; "Stay tuned!"; "That's it!" (a rough flag: more than one per 200 words outside casual chat)
- **Why it stands out:** Models add cheer to neutral content, and in professional English a string of exclamation marks reads as forced.
- **Instead:** Use periods. Keep one exclamation mark where the writer is plainly excited or greeting someone warmly.
- **Example:** ✗ We're thrilled to share our Q3 results! Revenue grew 12%! → ✓ We're pleased to share our Q3 results. Revenue grew 12%.
- **Fine when:** It is a casual message to friends, or a single "Congratulations!"
- **Checker rule:** `en.punctuation.exclamations`

### Suspense ellipses

- **Pattern:** an ellipsis (... or …) before a reveal or as a trailing hint: "And then... everything changed."; "But wait..."; "The answer might surprise you..."
- **Why it stands out:** It fakes a dramatic pause in text that has no drama.
- **Instead:** Use a period or a comma and let the next sentence do its work.
- **Example:** ✗ We tested the new layout and... conversions dropped. → ✓ We tested the new layout, and conversions dropped.
- **Fine when:** It marks an omission inside a quotation, or a speaker trailing off in dialogue.
- **Checker rule:** `en.punctuation.ellipsis-suspense`

### Serial comma drift

- **Pattern:** the serial (Oxford) comma in one list ("travel, meals, and lodging") and none in the next ("a laptop, a charger and ID"), within one text
- **Why it stands out:** Writers and house styles pick one convention. Models switch, sometimes within a paragraph.
- **Instead:** Follow the user's house style, or the variant's habit, and apply it to every list. Most US book and academic styles use the serial comma, while US news style (AP) leaves it out; much UK writing leaves it out, although Oxford style uses it.
- **Example:** ✗ We cover travel, meals, and lodging. Bring a laptop, a charger and ID. → ✓ We cover travel, meals and lodging. Bring a laptop, a charger and ID.

### Parenthetical teasers

- **Pattern:** asides in parentheses, often in titles and headings: "(and why it matters)"; "(and how to fix it)"; "(yes, really)"; "(spoiler: ...)"; "(more on that later)"
- **Why it stands out:** The aside performs a chatty voice, and machine-written posts attach it to titles by default, as in "What Is Zero Trust (And Why Does It Matter?)."
- **Instead:** Cut the aside, or turn it into a real clause.
- **Example:** ✗ Why your builds are slow (and how to fix them) → ✓ How to speed up slow builds
- **Checker rule:** `en.punctuation.parenthetical-teaser`

### Arrows and symbols as prose

- **Pattern:** "→" or "->" between ideas ("Better onboarding -> happier users"); "&" for "and" in running text; "+" for "plus" or "and"
- **Why it stands out:** Slide and note-taking shorthand turns up in finished prose because models copy the style of decks and social posts.
- **Instead:** Write the verb or conjunction the symbol stands for, such as "leads to," "means" or "and."
- **Example:** ✗ Faster checkout -> fewer abandoned carts -> more revenue. → ✓ Faster checkout means fewer abandoned carts and more revenue.
- **Fine when:** It is a UI path (File → Export), a diagram, code, or a name or set phrase such as R&D.

<a id="register"></a>
## Register

English has a single second-person pronoun, so register tells are about tone rather than address forms: corporate cheer in personal writing, servility toward the reader, sales talk in neutral text, and hedges stacked three deep.

### Hedge stacks

- **Pattern:** two or more hedges on one claim: "may potentially"; "could possibly"; "might perhaps"; "it could be argued that X may"; "generally tends to"
- **Why it stands out:** One hedge marks uncertainty; three mark a writer afraid of making any claim. Models stack them to avoid being wrong.
- **Instead:** Keep one hedge of the same strength and drop the rest.
- **Example:** ✗ This change may potentially help to reduce costs in some cases. → ✓ This change may reduce costs in some cases.
- **Fine when:** A scientific text grades its evidence on purpose ("may, in some patients, slightly lower blood pressure").
- **Checker rule:** `en.register.hedge-stack`

### Servility

- **Pattern:** "You're absolutely right!"; "I sincerely apologize for any inconvenience"; "I completely understand your frustration"; "Your satisfaction is our top priority"; "Rest assured"
- **Why it stands out:** Praise and apology come by reflex, before and after every answer. In support replies they read as a script, and in documents they are noise.
- **Instead:** Acknowledge once, specifically, and move to the answer. Apologize when something went wrong, and say what.
- **Example:** ✗ I completely understand your frustration, and I sincerely apologize for any inconvenience the failed export may have caused. → ✓ I'm sorry the export failed.
- **Fine when:** It is a real apology for a stated mistake, made once.
- **Checker rule:** `en.register.sycophancy`, `en.register.support-script`

### Hype promises

- **Pattern:** "take your X to the next level"; "supercharge your"; "transform the way you"; "Say goodbye to X and hello to Y"; "like never before"
- **Why it stands out:** Sales register gets applied to neutral subjects, so a guide to spreadsheet shortcuts promises to "transform" your working life.
- **Instead:** Say what the reader can do afterward, at the scale the text supports.
- **Example:** ✗ These shortcuts will supercharge your workflow and transform the way you use spreadsheets. → ✓ These shortcuts will save you time in spreadsheets.
- **Checker rule:** `en.phrases.unlock-potential`, `en.phrases.puffery`

### Press-release voice

- **Pattern:** "I'm thrilled to announce"; "We're excited to share"; "I'm humbled and honored"; "proud to be part of"; "This milestone would not have been possible without"
- **Why it stands out:** Press-release formulas get carried into personal posts, team emails and thank-you notes, where they sound staged.
- **Instead:** Give the news plainly. Thank specific people for specific things if the text names them.
- **Example:** ✗ I'm thrilled and humbled to announce that I've joined Brindlewood Health as Head of Data! → ✓ I'm happy to say I've joined Brindlewood Health as Head of Data.
- **Checker rule:** `en.register.announcement-gush`

### Reflexive balance

- **Pattern:** "While X offers many benefits, it also has drawbacks"; "There are pros and cons to both"; "It depends on your specific needs"; "Ultimately, the choice is yours"; "There is no one-size-fits-all answer"
- **Why it stands out:** Models hedge every judgment into a draw, even right after giving reasons to prefer one side.
- **Instead:** If the text reaches a view, state it. If the evidence is mixed, say what the choice depends on, using the facts already given.
- **Example:** ✗ Tool A is cheaper, and Tool B keeps audit logs. Both have their strengths, and the best choice depends on your specific needs. → ✓ Tool A is cheaper; choose Tool B if you need audit logs.
- **Fine when:** A neutral comparison deliberately leaves the decision to the reader.
- **Checker rule:** `en.register.reflexive-balance`

### Address drift

- **Pattern:** the same reader called "you," "users" and "one" in one text; "one should" in a casual piece; an inclusive "we all know" from a solo author
- **Why it stands out:** A person writing to someone keeps one way of addressing them. Machine text drifts because each sentence falls back on its own default.
- **Instead:** Pick the address the genre needs (usually "you" in guides and support replies) and keep it.
- **Example:** ✗ Users should restart the router. Once you've done that, one can check the lights. → ✓ Restart the router, then check the lights.
- **Fine when:** The text changes audience on purpose, such as a manual with a section for administrators.

### Stiff formality

- **Pattern:** "commence"; "prior to"; "in order to" in casual text; "kindly" in a request to a peer; no contractions anywhere in a chatty piece
- **Why it stands out:** The register sits a notch or two above the genre, which makes a friendly email sound like a court notice.
- **Instead:** Use the everyday word (start, before, to) and contractions where the genre allows them.
- **Example:** ✗ Prior to the meeting, kindly review the attached document in order to facilitate discussion. → ✓ Please read the attached document before the meeting so we can discuss it.
- **Fine when:** The genre is formal (legal, academic, some government writing), the author's own style is formal, or the text is en-IN, where "kindly" is ordinary polite usage.
- **Checker rule:** `en.register.inflated-verbs`

### Unsolicited caveats and advice

- **Pattern:** "It's always a good idea to consult a professional"; "Remember to prioritize your well-being"; "Be sure to do your own research"; "Results may vary"; "Always follow local regulations"
- **Why it stands out:** Chat models append safety notes and life advice nobody asked for, and the notes end up inside blog posts, recipes and product copy.
- **Instead:** Delete them unless the topic needs a warning; if it does, make the warning specific.
- **Example:** ✗ Bake for 25 minutes. As always, listen to your body and consult a nutritionist if you have dietary concerns. → ✓ Bake for 25 minutes.
- **Fine when:** The text is medical, legal or financial, and a specific warning is required or expected.
- **Checker rule:** `en.register.unsolicited-caveat`

<a id="quotes"></a>
## Quotation marks

The English variants use the same marks but disagree on which comes first and where the period goes. Follow the target variant, or the house style if the user names one.

| Variant | Primary | Nested | Spacing | Periods and commas | Question and exclamation marks |
|---|---|---|---|---|---|
| en-US | “double” | ‘single’ | none inside the marks | always inside the closing mark | inside only if they belong to the quotation; colons and semicolons always outside |
| en-GB | ‘single’ in most books; “double” in most newspapers | the other mark | none | inside only if they belong to the quoted words | same rule as periods |
| en-AU | ‘single’ in government style and much publishing | “double” | none | as en-GB | as en-GB |
| en-CA | “double” | ‘single’ | none | as en-US | as en-US |
| en-IN | “double” or ‘single’, by house style | the other mark | none | usually as en-GB | usually as en-GB |

### Straight and curly quotes mixed

- **Pattern:** "straight" and “curly” double quotes in one text; it's next to it’s; ' and ’ as apostrophes in alternate paragraphs
- **Why it stands out:** Mixed marks usually mean that text from different sources was stitched together, such as a chat answer and the author's own edits.
- **Instead:** Pick one style for the whole text: curly for published prose, straight where the destination expects plain characters, as Markdown, code and plain-text email usually do. Apostrophes follow the same choice (’ with curly quotes, ' with straight ones).
- **Example:** ✗ The team called it “urgent,” but the ticket said "low priority." → ✓ The team called it “urgent,” but the ticket said “low priority.”
- **Fine when:** Code, commands and literal strings keep straight quotes inside otherwise curly prose.
- **Checker rule:** `en.quotes.straight-and-curly`, `en.quotes.apostrophes`

### Periods and commas on the wrong side

- **Pattern:** in en-US or en-CA, a period or comma after a closing quote (the box was marked "fragile".); in en-GB, en-AU or en-IN, a period inside the quote of a fragment that is not a full sentence (the box was marked ‘fragile.’)
- **Why it stands out:** Models trained mostly on US text apply US placement to British text, and sometimes the reverse, often both in one document.
- **Instead:** Apply the variant's rule from the table.
- **Example:** ✗ (en-US) The box was marked "fragile". → ✓ The box was marked "fragile." ✗ (en-GB) The box was marked ‘fragile.’ → ✓ The box was marked ‘fragile’.
- **Fine when:** US technical writing places punctuation outside a quoted literal so that readers do not copy it, or uses code formatting instead.
- **Checker rule:** `en.quotes.us-punctuation`

### Single and double primary quotes mixed

- **Pattern:** "double" quotes for quotations in one paragraph and 'single' quotes for the same job in another; single quotes for speech and double for titles with no house rule behind it
- **Why it stands out:** A writer or a house style picks one primary mark. Machine text drifts between the US and UK defaults.
- **Instead:** Use the variant's primary mark for quotations and the other mark for quotations inside them.
- **Example:** ✗ (en-GB) She called the plan "ambitious". Her deputy called it 'unrealistic'. → ✓ She called the plan ‘ambitious’. Her deputy called it ‘unrealistic’.
- **Fine when:** A house style uses single quotes in headlines and double quotes in body text on purpose.

### Scare quotes for emphasis

- **Pattern:** quotation marks around ordinary words to stress or coin them: our "secret sauce"; the "why" behind it; a "smart" approach; that "aha" moment
- **Why it stands out:** Models wrap informal or figurative words in quotes, which reads as sarcasm or as nerves.
- **Instead:** Drop the quotes and commit to the word, or choose a plainer one.
- **Example:** ✗ Our "secret sauce" is a weekly review of every support ticket. → ✓ What sets us apart is a weekly review of every support ticket.
- **Fine when:** The writer means "so-called," or mentions a word as a word (the word "literally").

<a id="variants"></a>
## Regional variants

This skill covers en-US and en-GB in full and notes where en-AU, en-CA and en-IN differ. A rewrite follows one variant throughout; names, titles and quotations keep their own spelling.

| Feature | en-US | en-GB | en-AU | en-CA | en-IN |
|---|---|---|---|---|---|
| -or / -our | color, honor | colour, honour | colour (but the Labor Party) | colour | colour |
| -ize / -ise | organize | organise, or organize in Oxford spelling | organise | organize | organise (organize also seen) |
| -yze / -yse | analyze | analyse | analyse | analyze | analyse |
| -er / -re | center, theater | centre, theatre | centre | centre | centre |
| Doubled l | traveled, canceled | travelled, cancelled | travelled | travelled | travelled |
| -se / -ce | defense, license (noun and verb) | defence, licence (noun), license (verb) | defence, licence (noun) | defence, licence (noun) | defence, licence (noun) |
| program | program | programme; program for software | program | program | programme; program for software |
| -og / -ogue | catalog, dialog box | catalogue, dialogue | catalogue | catalogue | catalogue |
| Other spellings | gray, tire, check (bank) | grey, tyre, cheque | grey, tyre, cheque | grey, tire, cheque | grey, tyre, cheque |
| Everyday words | apartment, vacation, cell phone, zip code | flat, holiday, mobile, postcode | unit or apartment, holiday, mobile, postcode | apartment, vacation, cell phone, postal code | flat, holiday, mobile, PIN code |
| Dates | June 5, 2027; 6/5/2027 | 5 June 2027; 5/6/2027 | 5 June 2027; 5/6/2027 | June 5, 2027 or 5 June 2027; ISO 2027-06-05 for numeric dates | 5 June 2027; 5/6/2027 |
| Times | 3:30 p.m. | 3.30pm, 3:30pm or 15:30 | 3:30 pm or 3.30 pm | 3:30 p.m. | 3:30 pm or 3.30 pm |
| Titles | Mr., Dr. | Mr, Dr | Mr, Dr | Mr., Dr. | Mr or Mr., by house style |
| Collective nouns | the team is | the team is or are | the team is, mostly | the team is | the team is or are |
| Large numbers | million, billion | million, billion | million, billion | million, billion | lakh (1,00,000) and crore (1,00,00,000) alongside million |

### Spelling from two variants

- **Pattern:** forms from both variants in one text: color and colour; center and centre; traveled and travelled; defense and defence; gray and grey
- **Why it stands out:** A writer follows one standard. Models blend them, usually starting in US spelling and slipping into British forms when a source or the topic is British.
- **Instead:** Choose the variant (from the user, then from the majority of the text) and convert every form, including those in headings, captions and alt text. Other pairs worth checking: honor/honour, favor/favour, behavior/behaviour, neighbor/neighbour, labor/labour, theater/theatre, meter/metre (the unit), fiber/fibre, canceled/cancelled, modeling/modelling, jewelry/jewellery, fulfill/fulfil, enroll/enrol, skillful/skilful, offense/offence, license/licence, catalog/catalogue, analog/analogue, tire/tyre (the wheel), check/cheque (the bank kind), aluminum/aluminium, pajamas/pyjamas, cozy/cosy, skeptical/sceptical, mold/mould, plow/plough, aging/ageing, judgment/judgement, math/maths, program/programme.
- **Example:** ✗ The colour of the logo matches the center panel. → ✓ (en-US) The color of the logo matches the center panel. ✓ (en-GB) The colour of the logo matches the centre panel.
- **Fine when:** The other spelling belongs to a name or a quotation, such as a US research center's official name in a UK report, or Australia's Labor Party. "Program" for software in en-GB and "judgment" in British legal writing are standard too.
- **Checker rule:** `en.variants.us-uk-spelling`

### -ize and -ise in one text

- **Pattern:** organize next to prioritise; realise next to recognize; analyze in a text that otherwise uses -ise
- **Why it stands out:** It is the most common mixing tell in British text from models, because US -ize forms dominate what they were trained on.
- **Instead:** en-US and en-CA use -ize. en-GB and en-IN may use either, as long as they keep to one; en-AU uses -ise. "Analyse," "paralyse" and "catalyse" keep -yse in en-GB, en-AU and en-IN even under Oxford spelling, while en-CA has "analyze." Some verbs take -ise in every variant: advertise, advise, comprise, compromise, devise, exercise, improvise, revise, supervise, surprise, televise. Words worth checking: organize, realize, recognize, prioritize, optimize, apologize, customize, finalize, summarize, emphasize, minimize, criticize, analyze, paralyze.
- **Example:** ✗ We will organise the files and prioritize the urgent ones. → ✓ (en-GB) We will organise the files and prioritise the urgent ones.
- **Fine when:** A UK text uses -ize together with -our and -re throughout. That is Oxford spelling, a recognized house style, so leave it.
- **Checker rule:** `en.variants.ize-ise`

### Vocabulary from the other side

- **Pattern:** in en-GB text, "gotten," "math" and "fall" for autumn; in en-US text, "whilst" and "fortnight"; for the rest, see the everyday words in the table
- **Why it stands out:** One stray word tells the reader that the writer is outside the community the text addresses.
- **Instead:** Use the variant's everyday word. For an international audience, prefer words both sides share, such as "phone" or "autumn."
- **Example:** ✗ (en-GB) I've gotten three quotes from builders in the past fortnight. → ✓ I've got three quotes from builders in the past fortnight.
- **Fine when:** The word is in a quotation or a product name, or it belongs to the author's own settled mix, such as an American living in London.
- **Checker rule:** `en.variants.us-uk-vocabulary`

### Dates, times and numbers in two formats

- **Pattern:** "March 5, 2027" and "5 March 2027" in one text; numeric dates such as 03/05/2027 with no variant stated; "3:30 p.m." in a text that elsewhere writes "3.30pm"; lakh and crore beside million in the same en-IN table
- **Why it stands out:** Formats drift when a model combines sources, and a numeric date means different days on each side of the Atlantic.
- **Instead:** Use the variant's format consistently. Spell out the month for a mixed audience, and never change the date itself while converting it.
- **Example:** ✗ (en-US) The trial ran from 4 May to June 30, 2027. → ✓ The trial ran from May 4 to June 30, 2027.
- **Fine when:** ISO dates (2027-06-30) appear in technical text, logs or file names; they are fine in every variant.

### US typography in British text

- **Pattern:** in en-GB, en-AU or en-IN text, "Mr." and "Dr." with periods; closed em dashes (word—word); every period and comma inside the closing quote; "Dear Ms. Lund:" with a colon
- **Why it stands out:** Models default to US typography even after switching to British spelling, so the words look British and the marks look American.
- **Instead:** Write Mr, Mrs, Ms and Dr without a period, use logical punctuation with quotes, put a comma after the greeting, and prefer a spaced en dash (word – word) if a dash is needed at all.
- **Example:** ✗ (en-GB) Dear Mr. Hale: Thank you for your letter—we'll reply by Friday. → ✓ Dear Mr Hale, Thank you for your letter. We'll reply by Friday.
- **Fine when:** The text is en-CA, which follows US practice for these marks.
- **Checker rule:** `en.variants.title-periods`

### Overdone British

- **Pattern:** en-GB output that piles "whilst," "amongst" and "learnt" into every paragraph; "programme" for software; British spellings forced into US names and quotations
- **Why it stands out:** Asked for British English, models overapply the markers. British writers use "while" and "among" far more often than "whilst" and "amongst."
- **Instead:** Change what the variant requires (colour, centre, travelled) and leave optional forms, such as "while" or "whilst" and "learned" or "learnt," to the author.
- **Example:** ✗ Whilst the programme is installing, close other apps. → ✓ (en-GB) While the program is installing, close other apps.

<a id="formatting"></a>
## Formatting

Chat interfaces render Markdown, so machine text arrives with bold, bullets, headings and emoji that most destinations do not need. Format for where the text is going.

### Scattered bold

- **Pattern:** several bold phrases per paragraph, often abstract ones (**seamless experience**, **real-time insights**); whole sentences in bold (a rough flag: more than two bold spans in one paragraph of prose)
- **Why it stands out:** Bold on every other line flattens the emphasis it was meant to add, and in an article or email it looks like a chat answer.
- **Instead:** Remove bold from running prose. Keep it for one warning, a UI label or a term being defined.
- **Example:** ✗ Our **new dashboard** gives you **real-time insights** into **every campaign**. → ✓ Our new dashboard gives you real-time insights into every campaign.
- **Fine when:** Reference docs bold UI elements consistently (Click **Save**).
- **Checker rule:** `en.formatting.bold-sprinkle`

### Bold lead-in bullets

- **Pattern:** bullets that open with a bold label and a colon (`- **Speed:** ...`, `- **Security:** ...`, `- **Scalability:** ...`), usually three to five of them, one sentence each
- **Why it stands out:** It is the default layout of a chat answer, and it turns connected reasoning into a slide.
- **Instead:** Write two or three points as sentences. For a real list, drop the labels, or keep plain ones if the destination needs them.
- **Example:** ✗ `- **Faster:** Pages load in under a second.` `- **Cheaper:** Hosting costs fell 20%.` → ✓ Pages load in under a second, and hosting costs fell 20%.
- **Fine when:** It is material that readers scan, such as a glossary, release notes, a feature comparison or this catalog.
- **Checker rule:** `en.formatting.bold-lead-list`

### Emoji bullets and headings

- **Pattern:** lines that start with ✅, 🚀, 💡, 👉 or 🔥; keycap numbers (1️⃣ 2️⃣ 3️⃣) as list markers; an emoji at the end of every heading
- **Why it stands out:** It is a social-post habit that models carry into emails, docs and reports.
- **Instead:** Use plain bullets or sentences. Keep emoji only in casual genres where the author uses them, and at the author's rate.
- **Example:** ✗ 🚀 Faster builds ✅ Fewer errors 💡 Smarter caching → ✓ Faster builds, fewer errors and smarter caching
- **Fine when:** It is a chat message or an informal post in which emoji are part of the author's voice.
- **Checker rule:** `en.formatting.emoji-bullets`, `en.formatting.emoji`

### Title Case headings in body text

- **Pattern:** every subheading capitalized word by word ("Why This Matters"; "Key Benefits Of Our Approach"; "The Power Of Consistency"); a capitalized Of, And, To, For, With, In, On, At or mid-heading The is the clearest sign
- **Why it stands out:** Models apply headline case to every heading, even in short posts and emails, and often capitalize words that title-case rules keep lowercase.
- **Instead:** Use sentence case for subheadings unless the house style asks for title case. Most UK and online styles use sentence case throughout.
- **Example:** ✗ `## Key Benefits Of Our Approach` → ✓ `## Benefits of our approach`
- **Fine when:** The heading is the title of a book, film or article in a style that uses title case, or the organization's style guide requires it.
- **Checker rule:** `en.formatting.title-case-small-words`, `en.formatting.subtitle-heading`

### Headings in short texts

- **Pattern:** an email, post or answer under about 300 words split under two or more headings (`## Overview`, `## Next Steps`, `## Conclusion`)
- **Why it stands out:** Headings help readers find their way through long documents. In a short text they only show the chat template.
- **Instead:** Remove them and let paragraph breaks do the work. Fold a heading into the first sentence of its paragraph only if it adds information.
- **Example:** ✗ `## Overview` over one sentence, then `## Next Steps` over another → ✓ Two short paragraphs.
- **Fine when:** The destination has a fixed template, such as an incident report or a pull request description.

### Bullets instead of paragraphs

- **Pattern:** an argument, story or explanation chopped into one-sentence bullets, with the reasoning words (because, so, but) left out or stranded at the start of a bullet
- **Why it stands out:** Reasoning lives in the links between sentences. Bullets cut the links and leave a pile of claims.
- **Instead:** Rejoin the bullets into a paragraph and keep the links the text already states. Keep lists for steps, options and items that really are parallel.
- **Example:** ✗ `- Sales fell in Q2.` `- This was because the price rose in April.` → ✓ Sales fell in Q2 because the price rose in April.

### "Key takeaways" and closing summaries

- **Pattern:** "Key takeaways:"; "TL;DR:"; "In a nutshell:"; "Final thoughts"; "The bottom line" as a block at the end of a short piece, repeating its points as bullets
- **Why it stands out:** The reader has just read the points. A recap at the end of a 400-word text suggests the writer did not trust it.
- **Instead:** Delete the block. In a long report, put a summary at the top, where readers who skim will see it.
- **Example:** ✗ A 300-word post that ends with `## Key Takeaways` and three bullets restating its paragraphs → ✓ The post ends after its last paragraph.
- **Fine when:** Long reports, papers and manuals expect an executive summary or an abstract.
- **Checker rule:** `en.formatting.takeaways-heading`, `en.formatting.takeaways-label`

### Markdown in plain-text destinations

- **Pattern:** asterisks, pound signs, pipes and backticks in text meant for email, text messages, forms or social platforms: `**Note:**`, `## Update`, `| Plan | Price |`
- **Why it stands out:** The text was copied out of a chat window that rendered Markdown; elsewhere the symbols show up as raw characters.
- **Instead:** Find out where the text is going. For plain-text destinations, remove the syntax and use line breaks and plain words.
- **Example:** ✗ `**Reminder:** the office is closed on *Monday*.` → ✓ Reminder: the office is closed on Monday.

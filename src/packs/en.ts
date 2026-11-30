import { atStart, words } from '../text';
import type { LanguagePack } from '../types';

/**
 * English. Catalogue: skills/plainvoice-en/tells.md.
 * Weights: 3 = near-certain machine habit, 2 = clear tell, 1 = weak alone (often with minCount).
 */
const en: LanguagePack = {
  code: 'en',
  name: 'English',
  englishName: 'English',
  variants: ['en-US', 'en-GB', 'en-AU', 'en-CA', 'en-IE', 'en-IN', 'en-NZ', 'en-ZA'],
  abbreviations: ['e.g', 'i.e', 'etc', 'vs', 'mr', 'mrs', 'ms', 'dr', 'prof', 'inc', 'ltd', 'jr', 'sr', 'u.s', 'u.k', 'approx', 'dept', 'est'],
  detect: {
    stopwords: ['the', 'and', 'of', 'to', 'is', 'that', 'it', 'with', 'for', 'this', 'are', 'was', 'you', 'on', 'be', 'as', 'have', 'not', 'but', 'they', 'what', 'which', 'would', 'their', 'there'],
    hints: /\b(?:th|wh)\w+|\w+ing\b/,
  },
  rules: [
    // ── phrases ──────────────────────────────────────────────────────────────
    {
      id: 'en.phrases.scene-setting-opener',
      category: 'phrases',
      weight: 3,
      message: 'Scene-setting opener that says nothing. Start with the point.',
      patterns: [
        words([
          "in today's fast-paced world", "in today's digital world", "in today's digital age", "in today's digital landscape",
          "in today's ever-changing world", "in today's rapidly evolving", "in today's modern world", "in today's world",
          "in today's competitive", "in today's interconnected", 'in the ever-evolving world of', 'in the ever-changing world of',
          'in the ever-evolving landscape of', 'in an ever-evolving', 'in an increasingly digital', 'in an era of', 'in an era where',
          'in the digital age', 'in the modern era', 'in a world where',
        ]),
        /(?<![\p{L}])in\s+today['’]s\s+(?:[\p{L}-]+\s+){0,3}(?:world|landscape|age|era|environment|market|economy|society|climate)(?![\p{L}])/iu,
      ],
    },
    {
      id: 'en.phrases.importance-adjectives',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Importance adjective doing the work of an argument. Show why it matters.',
      patterns: [words(['crucial', 'pivotal', 'paramount', 'vital', 'indispensable', 'game-changing'])],
    },
    {
      id: 'en.phrases.importance-announcement',
      category: 'phrases',
      weight: 3,
      message: 'Announces that something matters instead of saying it. Drop the frame and state the fact.',
      patterns: [
        words([
          "it's important to note", "it's important to remember", "it's important to understand", "it's important to recognize",
          "it's worth noting", "it's worth mentioning", "it's crucial to", "it's essential to note", "it's essential to understand",
          "it's vital to", 'it is important to note', 'it is worth noting', 'it should be noted', 'it bears mentioning',
          'needless to say', 'it goes without saying',
        ]),
      ],
    },
    {
      id: 'en.phrases.delve',
      category: 'phrases',
      weight: 3,
      message: '“Delve” is the best-known machine word. Say look at, cover or explain.',
      patterns: [words(['delve', 'delves', 'delved', 'delving'])],
    },
    {
      id: 'en.phrases.dive-in',
      category: 'phrases',
      weight: 2,
      message: 'Diving metaphor as a transition. Just begin.',
      patterns: [words(["let's dive in", "let's dive into", "let's dive deeper", 'dive deep into', 'take a deep dive', 'a deep dive into', 'deep dive into', 'dive into the world of'])],
    },
    {
      id: 'en.phrases.ornamental-metaphor',
      category: 'phrases',
      weight: 3,
      message: 'Ornamental metaphor typical of generated prose. Name the actual thing.',
      patterns: [words(['tapestry', 'rich tapestry', 'testament to', 'a symphony of', 'a beacon of', 'treasure trove', 'a melting pot of', 'the fabric of', 'intricate dance', 'kaleidoscope of', 'labyrinth of'])],
    },
    {
      id: 'en.phrases.crucial-role',
      category: 'phrases',
      weight: 3,
      message: '“Plays a crucial role” inflates. Say what it does.',
      patterns: [words(['plays a crucial role', 'plays a pivotal role', 'plays a vital role', 'plays a key role', 'plays a significant role', 'plays an important role', 'plays an integral role', 'plays a central role', 'play a crucial role', 'play a pivotal role', 'play a vital role', 'play a key role', 'playing a crucial role', 'playing a pivotal role'])],
    },
    {
      id: 'en.phrases.landscape-navigate',
      category: 'phrases',
      weight: 2,
      message: 'Landscape and navigation clichés. Name the field and the difficulty.',
      patterns: [
        words([
          'the evolving landscape', 'the ever-evolving landscape', 'the digital landscape', 'the competitive landscape', 'the modern landscape',
          'navigate the complexities', 'navigating the complexities', 'navigate the challenges', 'navigating the challenges',
          'navigate the landscape', 'navigating the landscape', 'navigate the intricacies', 'the intricacies of', 'the complexities of',
          'in the realm of', 'the realm of',
        ]),
      ],
    },
    {
      id: 'en.phrases.unlock-potential',
      category: 'phrases',
      weight: 2,
      message: 'Unlock/harness/elevate hype. Say what changes and for whom.',
      patterns: [
        words([
          'unlock the full potential', 'unlock the potential', 'unlock your potential', 'unlock its potential', 'unlock the power of',
          'unlocking the power of', 'unlock new possibilities', 'unlock the secrets', 'harness the power of', 'harnessing the power of',
          'unleash the power of', 'unleash your', 'elevate your', 'take it to the next level', 'to the next level', 'supercharge your',
          'empower you to', 'empowers you to', 'empowering users', 'empowers teams', 'empowering businesses',
        ]),
      ],
    },
    {
      id: 'en.phrases.journey',
      category: 'phrases',
      weight: 2,
      message: 'Journey metaphor for an ordinary process. Describe the steps.',
      patterns: [words(['embark on a journey', 'embark on your journey', 'embark on this journey', 'embarking on a journey', 'on this journey', 'your journey to', 'the journey of', 'the journey toward', 'the journey towards', 'embark on', 'embarking on'])],
    },
    {
      id: 'en.phrases.buzzwords',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Generic buzzword. Replace it with the specific property, or cut it.',
      patterns: [
        words([
          'seamless', 'seamlessly', 'robust', 'cutting-edge', 'state-of-the-art', 'best-in-class', 'world-class', 'next-generation',
          'leverage', 'leverages', 'leveraging', 'synergy', 'synergies', 'holistic', 'streamline', 'streamlines', 'streamlined',
          'streamlining', 'foster', 'fosters', 'fostering', 'bolster', 'bolsters', 'spearhead', 'spearheading', 'paradigm shift',
          'ever-evolving', 'dynamic landscape', 'actionable insights', 'game-changer', 'game-changing',
        ]),
      ],
    },
    {
      id: 'en.phrases.intensifiers',
      category: 'phrases',
      weight: 1,
      minCount: 3,
      message: 'Stacked intensifiers. Keep the fact; let it carry the weight.',
      patterns: [words(['truly', 'incredibly', 'remarkably', 'profoundly', 'undeniably', 'unparalleled', 'unprecedented', 'invaluable', 'indispensable', 'vibrant', 'bustling', 'nestled', 'breathtaking', 'awe-inspiring', 'meticulous', 'meticulously', 'utmost'])],
    },
    {
      id: 'en.phrases.connectors',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Essay connector at the start of a sentence. Most sentences need none.',
      patterns: [words(['moreover', 'furthermore', 'additionally', 'in addition', 'notably', 'importantly', 'consequently', 'subsequently'], { start: true })],
    },
    {
      id: 'en.phrases.wrap-up',
      category: 'phrases',
      weight: 2,
      message: 'Summary closer. End on the last useful sentence instead.',
      patterns: [
        words(['in conclusion', 'in summary', 'to sum up', 'to summarize', 'all in all', 'at the end of the day', 'in essence', 'the bottom line is', 'when all is said and done'], { start: true }),
        words(['ultimately', 'overall'], { start: true }),
      ],
    },
    {
      id: 'en.phrases.chatbot-leftover',
      category: 'phrases',
      weight: 3,
      message: 'Chat-assistant leftover. Delete it.',
      patterns: [
        words([
          'as an ai', 'as an ai language model', 'as a language model', 'as of my last update', 'as of my knowledge cutoff',
          'as of my last knowledge update', "i don't have real-time", "i don't have personal", 'i hope this helps', 'hope this helps',
          'great question', 'excellent question', "here's a revised version", "here's an improved version", "here's a rewritten version",
          "here's a breakdown", "here's a quick overview", "here's a summary", "here's the updated", 'i hope this email finds you well',
          'i hope this message finds you well', 'i hope this finds you well',
        ]),
        atStart(`(?:Certainly|Absolutely|Of course|Sure)!\\s+(?:Here|I)(?:['’]s|\\s+is|\\s+can|['’]d|\\s+would)?`),
      ],
    },
    {
      id: 'en.phrases.help-offer',
      category: 'phrases',
      weight: 2,
      message: 'Open-ended offer of help. Say what you will do, or cut it.',
      patterns: [words(['feel free to reach out', 'feel free to ask', 'feel free to contact', "don't hesitate to reach out", "don't hesitate to contact", "don't hesitate to ask", 'let me know if you have any questions', 'let me know if you need anything', 'let me know if you need any', 'let me know if there is anything', 'happy to help', "i'd be happy to help", "i'd be glad to help"])],
    },
    {
      id: 'en.phrases.puffery',
      category: 'phrases',
      weight: 2,
      message: 'Promotional framing. Give the number or the feature instead.',
      patterns: [words(['boasts a', 'boasts an', 'boasts over', 'stands as a', 'stands as an', 'serves as a testament', 'serves as a reminder', 'nothing short of', 'second to none', 'a must-have', 'a must-read', 'the perfect blend', 'a true game-changer', 'redefines', 'redefining', 'revolutionize', 'revolutionizes', 'revolutionizing', 'revolutionise', 'revolutionising', 'transformative', 'groundbreaking'])],
    },
    {
      id: 'en.phrases.vague-quantity',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Vague quantity. Give the number, or list the items.',
      patterns: [words(['a wide range of', 'a wide array of', 'a wide variety of', 'a broad range of', 'a plethora of', 'a myriad of', 'myriad', 'a multitude of', 'countless', 'a host of', 'an array of'])],
    },
    {
      id: 'en.phrases.when-it-comes-to',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: '“When it comes to” is filler. Start with the subject.',
      patterns: [words(['when it comes to'])],
    },
    {
      id: 'en.phrases.ease-promise',
      category: 'phrases',
      weight: 2,
      message: 'Promise that the task is easy. Describe the steps and let the reader judge.',
      patterns: [words(["it's that simple", "it's that easy", 'in just a few clicks', 'with just a few clicks', 'in a few simple steps', 'hassle-free', 'effortless', 'effortlessly', 'simply run', 'simply click', 'simply connect'])],
    },
    {
      id: 'en.phrases.scholarly-filler',
      category: 'phrases',
      weight: 2,
      message: 'Academic-sounding filler. Say what the study or argument found.',
      patterns: [words(['sheds light on', 'shed light on', 'shedding light on', 'multifaceted', 'a nuanced understanding', 'the intricate interplay', 'the interplay between', 'a comprehensive overview', 'a comprehensive study', 'this comprehensive'])],
    },
    {
      id: 'en.phrases.unsourced-authority',
      category: 'phrases',
      weight: 2,
      message: 'Authority with no source. Name the study or expert, or keep the claim as your own.',
      patterns: [words(['experts agree', 'experts say', 'studies show', 'studies have shown', 'research shows', 'research has shown', 'it is widely recognized', 'it is widely recognised', 'it is widely accepted', 'many experts believe', 'according to experts', 'according to industry leaders'])],
    },
    {
      id: 'en.phrases.uplift-closer',
      category: 'phrases',
      weight: 2,
      message: 'Vague optimism tacked on at the end. Stop at the last fact or the next real event.',
      patterns: [words(['only time will tell', 'paving the way for', 'paves the way for', 'exciting times lie ahead', 'exciting times ahead', "the sky's the limit", 'a brighter future', 'the future looks bright'])],
    },
    {
      id: 'en.phrases.email-padding',
      category: 'phrases',
      weight: 2,
      message: 'Stock email padding. Open with the reason for writing.',
      patterns: [words(['i wanted to take a moment to', 'i wanted to reach out', "i'm reaching out to", 'i am reaching out to', 'after careful consideration', "i've gone ahead and", 'i have gone ahead and', 'thank you for your continued support', 'thank you for your patience and understanding', 'thank you for your continued hard work'])],
    },
    {
      id: 'en.phrases.placeholder',
      category: 'phrases',
      weight: 3,
      message: 'Unfilled template placeholder. Fill it in with a real value or point it out.',
      patterns: [/\[(?:Your|Insert|Recipient|Company|Client|Manager)['’ ]?[^\]\n]{0,30}\]/iu],
    },
    {
      id: 'en.phrases.list-signposts',
      category: 'phrases',
      weight: 2,
      message: 'Ranking signpost with no reason behind it. Start the point with its content.',
      patterns: [words(['first and foremost', 'last but not least', 'another important factor to consider', 'another key factor to consider', 'one key aspect to consider', 'another key aspect'])],
    },

    // ── structures ───────────────────────────────────────────────────────────
    {
      id: 'en.structures.not-x-but-y',
      category: 'structures',
      weight: 3,
      message: 'Contrast frame (“it’s not X, it’s Y”). Say what it is, once.',
      patterns: [
        /(?<![\p{L}])(?:it|this|that)(?:['’]s|\s+is|\s+isn['’]t)\s+not\s+(?:just|only|merely|simply|about)\b[^.!?\n]{1,80}?[,;:—–-]\s*(?:it|this|that)(?:['’]s|\s+is)\b/iu,
        /(?<![\p{L}])(?:isn['’]t|is\s+not|aren['’]t|are\s+not|wasn['’]t)\s+(?:just|only|merely|simply)\s+(?:about\s+)?[^.!?\n]{1,60}?[,;—–]\s*(?:it|they|this)(?:['’]s|['’]re|\s+is|\s+are|\s+was)\b/iu,
        /(?<![\p{L}])not\s+(?:just|only|merely)\s+[^.!?\n]{1,60}?,?\s+but\s+(?:also\s+)?/iu,
        words(['more than just a', 'more than just an']),
      ],
    },
    {
      id: 'en.structures.whether-youre',
      category: 'structures',
      weight: 2,
      message: '“Whether you’re a X or a Y” addresses everyone and no one. Name the reader.',
      patterns: [/(?<![\p{L}])whether\s+you(?:['’]re|\s+are)\s+(?:a|an|just|new)\b[^.!?\n]{1,60}?\s+or\s+(?:a|an|just|an?\s+experienced|a\s+seasoned)\b/iu],
    },
    {
      id: 'en.structures.from-x-to-y',
      category: 'structures',
      weight: 2,
      message: 'Sentence-opening “From X to Y,” range. List what you mean or cut it.',
      patterns: [atStart(`From\\s+[^,.!?\\n]{2,40}?\\s+to\\s+[^,.!?\\n]{2,40}?,`)],
    },
    {
      id: 'en.structures.staged-reveal',
      category: 'structures',
      weight: 3,
      message: 'Staged reveal (“The result? …”). Say the result.',
      patterns: [
        atStart(`(?:And\\s+|But\\s+)?(?:the|The)\\s+(?:result|best part|catch|kicker|secret|answer|truth|problem|twist|real question|reason|good news|bad news|outcome|payoff|takeaway)\\s*\\?`),
        atStart(`(?:Why|How)\\?\\s+(?:Because|Simple)\\b`),
        words(['sound familiar?']),
      ],
    },
    {
      id: 'en.structures.heres-the-thing',
      category: 'structures',
      weight: 2,
      message: 'Throat-clearing set-up. Delete it and keep what follows.',
      patterns: [words(["here's the thing", "here's the kicker", "here's the catch", "here's the deal", "here's the truth", "here's the secret", "here's why", "here's what you need to know", "here's what matters", 'the truth is', 'the reality is', 'make no mistake'])],
    },
    {
      id: 'en.structures.thats-where',
      category: 'structures',
      weight: 2,
      message: '“That’s where X comes in” sales pivot. Say what X does.',
      patterns: [/(?<![\p{L}])that['’]s\s+where\s+[^.!?\n]{1,40}?\s+comes?\s+in(?![\p{L}])/iu, words(['enter:'])],
    },
    {
      id: 'en.structures.ready-to',
      category: 'structures',
      weight: 2,
      message: 'Rhetorical call to action (“Ready to …?”). Tell the reader the next step plainly.',
      patterns: [atStart(`(?:Are you |So,? )?(?:Ready|ready) to [^.!?\\n]{2,60}\\?`)],
    },
    {
      id: 'en.structures.ing-tail',
      category: 'structures',
      weight: 2,
      message: 'Trailing “-ing” clause that comments on the sentence. Make it a separate claim or drop it.',
      patterns: [/,\s+(?:highlighting|underscoring|emphasizing|emphasising|showcasing|reflecting|demonstrating|illustrating|signaling|signalling|cementing|solidifying|reinforcing|paving\s+the\s+way|fostering|contributing\s+to|marking\s+a)\b/iu],
    },
    {
      id: 'en.structures.simple-colon',
      category: 'structures',
      weight: 2,
      message: 'Colon reveal (“The answer is simple: …”). State the answer.',
      patterns: [/(?<![\p{L}])(?:the\s+(?:answer|solution|reason|truth|secret|key|result|lesson|takeaway)\s+is\s+(?:simple|clear)|it(?:['’]s|\s+is)\s+simple|one\s+word)\s*:/iu],
    },
    {
      id: 'en.structures.lets',
      category: 'structures',
      weight: 2,
      message: 'Tour-guide “Let’s …”. Start with the content.',
      patterns: [words(["let's explore", "let's unpack", "let's break it down", "let's break this down", "let's break down", "let's take a closer look", "let's take a look", "let's walk through", "let's get started", "let's look at", 'let us explore', 'let us delve'], { start: true })],
    },
    {
      id: 'en.structures.imagine-opener',
      category: 'structures',
      weight: 2,
      message: '“Imagine …” or “Have you ever wondered …” opener. Begin with the situation itself.',
      patterns: [
        atStart(`Imagine\\s+(?:a\\s+world|if|being|having|waking|that|this|you)\\b`),
        words(['have you ever wondered', 'ever wondered', 'have you ever found yourself', 'did you know that'], { start: true }),
      ],
    },
    {
      id: 'en.structures.no-x-no-y',
      category: 'structures',
      weight: 2,
      message: 'Fragment pair (“No fluff. No filler.”). Write one plain sentence.',
      patterns: [atStart(`No\\s+[\\p{L}-]+\\.\\s+No\\s+[\\p{L}-]+\\.`), atStart(`Just\\s+[\\p{L}-]+(?:\\s+[\\p{L}-]+)?\\.\\s+Just\\s+[\\p{L}-]+`)],
    },
    {
      id: 'en.structures.one-line-closer',
      category: 'structures',
      weight: 3,
      message: 'Aphorism or applause line as a closer. End on the last fact.',
      patterns: [words(['let that sink in', 'and that changes everything', 'and that makes all the difference', "and that's the point", "and that's what matters", 'the rest is history', 'food for thought', 'the possibilities are endless', 'the future is bright', 'the choice is yours', 'and honestly?'])],
    },
    {
      id: 'en.structures.triads',
      category: 'structures',
      weight: 1,
      minCount: 3,
      per100: 0.6,
      message: 'Lists of three, again and again. Keep the items that carry information; two or four are fine too.',
      patterns: [/(?<![\p{L}\p{N}-])\p{L}[\p{Ll}'’-]{2,},\s+\p{Ll}[\p{Ll}'’-]{2,},?\s+(?:and|or)\s+\p{Ll}[\p{Ll}'’-]{2,}(?![\p{L}\p{N}])/u],
    },

    {
      id: 'en.structures.denial-pair',
      category: 'structures',
      weight: 2,
      message: 'Two-sentence denial (“It’s not X. It’s Y.”). Make the positive claim.',
      patterns: [atStart(`(?:It|This|That)(?:['’]s\\s+not|\\s+is\\s+not|\\s+isn['’]t)\\s+[^.!?\\n]{1,50}?[.!]\\s+(?:It|This|That)(?:['’]s|\\s+is)\\s`)],
    },

    // ── rhythm ───────────────────────────────────────────────────────────────
    {
      id: 'en.rhythm.paragraph-moral',
      category: 'rhythm',
      weight: 2,
      message: 'Lesson tacked onto the paragraph. End on the last fact or detail.',
      patterns: [words(["it's a reminder that", 'it is a reminder that', 'this is a reminder that', "and that's what makes", 'and that is what makes', "in the end, it's all about", "at its core, it's about", "at the end of the day, it's about"])],
    },

    // ── punctuation ──────────────────────────────────────────────────────────
    {
      id: 'en.punctuation.colon-reveal',
      category: 'punctuation',
      weight: 2,
      message: 'Colon reveal (“The secret: consistency.”). Write a full sentence with a verb.',
      patterns: [atStart(`(?:The|Our|My|One)\\s+(?:secret|verdict|catch|lesson|takeaway|twist|reason|formula|trick|difference)\\s*:\\s*[\\p{L}-]+(?:\\s+[\\p{L}-]+){0,3}[.!](?=\\s|$)`)],
    },
    {
      id: 'en.punctuation.parenthetical-teaser',
      category: 'punctuation',
      weight: 2,
      message: 'Chatty parenthetical teaser. Cut it or make it a real clause.',
      patterns: [words(['(and why it matters)', '(and why it matters!)', '(and how to fix it)', '(and how to fix them)', '(and why you should care)', '(and what to do about it)', '(yes, really)', '(spoiler alert:'])],
    },
    {
      id: 'en.punctuation.ellipsis-suspense',
      category: 'punctuation',
      weight: 1,
      minCount: 2,
      message: 'Ellipsis used for suspense. Finish the sentence.',
      patterns: [/(?<=\p{L})(?:\.\.\.|…)(?=\s+\p{Lu})/u],
    },

    // ── register ─────────────────────────────────────────────────────────────
    {
      id: 'en.register.hedge-stack',
      category: 'register',
      weight: 2,
      message: 'Stacked hedges. Keep one, matched to how sure you really are.',
      patterns: [words(['may potentially', 'might potentially', 'could potentially', 'can potentially', 'may possibly', 'might possibly', 'could possibly', 'it could be argued that', 'to some extent', 'to a certain extent', 'in some ways', 'it is generally believed', 'it is often said', 'arguably'])],
    },
    {
      id: 'en.register.sycophancy',
      category: 'register',
      weight: 2,
      message: 'Flattery of the reader or the question. Answer instead.',
      patterns: [words(["you're absolutely right", 'you are absolutely right', "that's a great question", "that's an excellent question", "that's a great point", 'what a great question', 'what a fantastic idea', 'excellent point', 'great point'])],
    },
    {
      id: 'en.register.announcement-gush',
      category: 'register',
      weight: 2,
      message: 'Gushing announcement opener. Lead with the news.',
      patterns: [words(["i'm thrilled to announce", "i'm thrilled to share", "i'm excited to announce", "i'm excited to share", "i'm so excited to", "i'm delighted to share", "i'm humbled to", "i'm honored to announce", "we're thrilled to", "we're excited to announce", "we're excited to share", 'thrilled to announce', 'excited to announce'])],
    },
    {
      id: 'en.register.inflated-verbs',
      category: 'register',
      weight: 1,
      minCount: 2,
      message: 'Inflated word. Prefer the plain one (use, help, start, before, to).',
      patterns: [words(['utilize', 'utilizes', 'utilizing', 'utilization', 'utilise', 'utilising', 'facilitate', 'facilitates', 'facilitating', 'commence', 'commences', 'endeavor', 'endeavour', 'ascertain', 'in order to', 'prior to', 'a number of', 'with regard to', 'in terms of'])],
    },
    {
      id: 'en.register.corporate',
      category: 'register',
      weight: 1,
      minCount: 2,
      message: 'Corporate jargon. Say the concrete action.',
      patterns: [words(['circle back', 'touch base', 'move the needle', 'low-hanging fruit', 'value-add', 'drive engagement', 'drive growth', 'drive results', 'drive value', 'key stakeholders', 'thought leadership', 'mission-critical', 'deliver value', 'at scale', 'best practices'])],
    },

    {
      id: 'en.register.support-script',
      category: 'register',
      weight: 2,
      message: 'Scripted apology or empathy line. Apologize once, for the actual problem.',
      patterns: [words(['i sincerely apologize for any inconvenience', 'apologize for any inconvenience', 'apologise for any inconvenience', 'apologies for any inconvenience', 'i completely understand your frustration', 'i understand how frustrating', 'your satisfaction is our top priority', 'rest assured', 'we value your feedback'])],
    },
    {
      id: 'en.register.unsolicited-caveat',
      category: 'register',
      weight: 2,
      message: 'Safety note or life advice nobody asked for. Delete it, or make the warning specific.',
      patterns: [words(["it's always a good idea to consult", 'it is always a good idea to consult', 'always consult a professional', 'be sure to do your own research', 'remember to prioritize your', 'remember to prioritise your', 'listen to your body and consult'])],
    },
    {
      id: 'en.register.reflexive-balance',
      category: 'register',
      weight: 2,
      message: 'Every judgment hedged into a draw. If the text reaches a view, state it.',
      patterns: [words(['there are pros and cons to both', 'both have their strengths', 'depends on your specific needs', 'depends on your individual needs', 'depends on your unique needs', 'there is no one-size-fits-all', "there's no one-size-fits-all", 'the choice is ultimately yours'])],
    },

    // ── quotes ───────────────────────────────────────────────────────────────
    {
      kind: 'mix',
      id: 'en.quotes.straight-and-curly',
      category: 'quotes',
      weight: 1,
      message: 'Straight and curly quotes mixed; this text mostly uses {other}. Pick one style.',
      sides: [
        { label: 'curly “…”', patterns: [/“[^”\n]{1,200}”/u] },
        { label: 'straight "…"', patterns: [/(?<![\p{L}\p{N}])"[^"\n]{1,200}"(?![\p{L}\p{N}])/u] },
      ],
    },
    {
      kind: 'mix',
      id: 'en.quotes.apostrophes',
      category: 'quotes',
      weight: 1,
      message: 'Straight and curly apostrophes mixed; this text mostly uses {other}.',
      sides: [
        { label: 'curly ’', patterns: [/(?<=\p{L})’(?=\p{L})/u] },
        { label: "straight '", patterns: [/(?<=\p{L})'(?=\p{L})/u] },
      ],
    },
    {
      id: 'en.quotes.us-punctuation',
      category: 'quotes',
      weight: 1,
      variants: ['en-US'],
      message: 'US style puts the comma or period inside the closing quote.',
      // Straight quotes added: Markdown drafts mostly use them, so curly-only missed most cases.
      patterns: [/(?<=\p{L})”[.,](?=\s|$)/u, /(?<=\p{L})"[.,](?=\s|$)/u],
    },

    // ── variants ─────────────────────────────────────────────────────────────
    {
      kind: 'mix',
      id: 'en.variants.us-uk-spelling',
      category: 'variants',
      weight: 2,
      exceptVariants: ['en-CA'],
      message: 'US and UK spelling mixed ({side} here, {other} elsewhere). Keep one variant.',
      sides: [
        {
          label: 'US spelling',
          variants: ['en-US'],
          patterns: [
            words([
              'color', 'colors', 'colored', 'favorite', 'favorites', 'favor', 'behavior', 'behaviors', 'honor', 'humor', 'labor',
              'neighbor', 'neighbors', 'flavor', 'rumor', 'center', 'centers', 'centered', 'theater', 'fiber', 'liter', 'defense',
              'offense', 'traveled', 'traveling', 'traveler', 'canceled', 'canceling', 'modeling', 'labeled', 'labeling', 'catalog',
              'gray', 'aluminum', 'jewelry', 'mom', 'fulfill', 'enroll', 'skeptical', 'pajamas', 'plow', 'mold',
            ]),
          ],
        },
        {
          label: 'UK spelling',
          variants: ['en-GB', 'en-AU', 'en-IE', 'en-NZ', 'en-ZA', 'en-IN'],
          patterns: [
            words([
              'colour', 'colours', 'coloured', 'favourite', 'favourites', 'favour', 'behaviour', 'behaviours', 'honour', 'humour',
              'labour', 'neighbour', 'neighbours', 'flavour', 'rumour', 'centre', 'centres', 'centred', 'theatre', 'fibre', 'litre',
              'defence', 'offence', 'travelled', 'travelling', 'traveller', 'cancelled', 'cancelling', 'modelling', 'labelled',
              'labelling', 'catalogue', 'grey', 'aluminium', 'jewellery', 'mum', 'fulfil', 'enrol', 'sceptical', 'pyjamas', 'plough',
              'mould',
            ]),
          ],
        },
      ],
    },
    {
      kind: 'mix',
      id: 'en.variants.ize-ise',
      category: 'variants',
      weight: 1,
      message: '-ize and -ise endings mixed ({side} here, {other} elsewhere). Pick one.',
      sides: [
        {
          label: '-ize',
          variants: ['en-US', 'en-CA'],
          patterns: [words(['organize', 'organized', 'organizing', 'organization', 'organizations', 'realize', 'realized', 'recognize', 'recognized', 'prioritize', 'prioritized', 'optimize', 'optimized', 'optimization', 'customize', 'customized', 'summarize', 'summarized', 'analyze', 'analyzed', 'emphasize', 'minimize', 'maximize', 'standardize', 'apologize', 'specialize', 'specialized', 'categorize'])],
        },
        {
          label: '-ise',
          patterns: [words(['organise', 'organised', 'organising', 'organisation', 'organisations', 'realise', 'realised', 'recognise', 'recognised', 'prioritise', 'prioritised', 'optimise', 'optimised', 'optimisation', 'customise', 'customised', 'summarise', 'summarised', 'analyse', 'analysed', 'emphasise', 'minimise', 'maximise', 'standardise', 'apologise', 'specialise', 'specialised', 'categorise'])],
        },
      ],
    },

    {
      kind: 'mix',
      id: 'en.variants.us-uk-vocabulary',
      category: 'variants',
      weight: 1,
      exceptVariants: ['en-CA'],
      message: 'US and UK vocabulary mixed ({side} here, {other} elsewhere). Use one variant’s everyday words.',
      sides: [
        {
          label: 'US vocabulary',
          variants: ['en-US'],
          patterns: [words(['gotten', 'cell phone', 'cellphone', 'zip code', 'sidewalk', 'on the weekend', 'math class', 'vacation days'])],
        },
        {
          label: 'UK vocabulary',
          variants: ['en-GB', 'en-AU', 'en-IE', 'en-NZ', 'en-ZA', 'en-IN'],
          patterns: [words(['whilst', 'amongst', 'fortnight', 'maths', 'postcode', 'mobile phone', 'pavement', 'at the weekend'])],
        },
      ],
    },
    {
      kind: 'mix',
      id: 'en.variants.title-periods',
      category: 'variants',
      weight: 1,
      message: 'Titles written two ways ({side} here, {other} elsewhere). US style writes Mr. with a period, UK style Mr without one.',
      sides: [
        { label: 'Mr. / Dr.', variants: ['en-US', 'en-CA'], patterns: [/(?<![\p{L}])(?:Mr|Mrs|Ms|Dr)\.(?=\s+\p{Lu})/u] },
        { label: 'Mr / Dr', variants: ['en-GB', 'en-AU', 'en-IE', 'en-NZ', 'en-ZA', 'en-IN'], patterns: [/(?<![\p{L}])(?:Mr|Mrs|Ms|Dr)(?=\s+\p{Lu})/u] },
      ],
    },

    // ── formatting ───────────────────────────────────────────────────────────
    {
      id: 'en.formatting.title-case-small-words',
      category: 'formatting',
      weight: 2,
      message: 'Heading capitalizes small words (Of, And, To) that every title-case style keeps lowercase. Use sentence case.',
      patterns: [/^[ \t]{0,3}#{1,6}[ \t]+(?=[^\n]*?\p{Lu}\p{Ll}+[ \t]+(?:Of|And|Or|Nor|But|To|For|In|On|At|The)[ \t]+\p{Lu})[^\n]+/u],
    },
    {
      id: 'en.formatting.takeaways-label',
      category: 'formatting',
      weight: 2,
      message: 'Boilerplate recap label. If the text already made the points, drop the block.',
      patterns: [/^[ \t>*-]*(?:Key[ \t]+takeaways?|TL;?DR|In[ \t]+a[ \t]+nutshell|Final[ \t]+thoughts)[ \t]*:/imu],
    },
    {
      id: 'en.formatting.gerund-heading',
      category: 'formatting',
      weight: 2,
      message: 'Heading that opens with a hype gerund (Unlocking, Mastering …). Name the topic.',
      patterns: [/(?<=^[ \t]{0,3}#{1,6}[ \t]+)(?:Unlocking|Mastering|Navigating|Demystifying|Harnessing|Exploring|Embracing|Unleashing|Elevating|Empowering|Revolutionizing|Revolutionising|Transforming|Maximizing|Maximising|Supercharging)\b/u],
    },
    {
      id: 'en.formatting.subtitle-heading',
      category: 'formatting',
      weight: 2,
      message: 'Two-part “X: A Complete Guide” heading. One plain title is enough.',
      patterns: [/(?<=^[ \t]{0,3}#{1,6}[ \t]+)[^:\n]{2,60}:[ \t]+(?:A|An|The|Your)[ \t]+(?:Comprehensive|Complete|Ultimate|Definitive|Practical|Step-by-Step|Deep|Beginner['’]s)\b/iu],
    },
    {
      id: 'en.formatting.takeaways-heading',
      category: 'formatting',
      weight: 2,
      message: 'Boilerplate closing section. If the text already made the points, drop it.',
      patterns: [/(?<=^[ \t]{0,3}#{1,6}[ \t]+)(?:Key[ \t]+Takeaways?|Final[ \t]+Thoughts|Wrapping[ \t]+Up|The[ \t]+Bottom[ \t]+Line|In[ \t]+a[ \t]+Nutshell|TL;?DR)[ \t]*:?[ \t]*$/imu],
    },
  ],
  checks: {
    rhythm: { message: '{count} sentences of similar length in a row ({min}–{max} words). Mix short and long ones.' },
    paragraphs: { message: '{count} paragraphs of almost the same size in a row. Let paragraph length follow the content.' },
    openers: { message: '{count} sentences in a row start with “{word}”. Vary the openings.' },
    transitions: {
      message: '{count} of {total} sentences here open with a connector ({list}). Keep only the ones the logic needs.',
      words: words(['moreover', 'furthermore', 'additionally', 'in addition', 'however', 'consequently', 'therefore', 'thus', 'overall', 'ultimately', 'notably', 'importantly', 'similarly', 'likewise', 'meanwhile', 'finally', 'firstly', 'secondly', 'lastly', 'as a result', 'in conclusion']),
    },
    dashes: { message: '{count} dashes in {units} words. Use commas, parentheses or full stops for most of them.', pattern: /—|(?<=\S)[ \t]?--[ \t]?(?=\S)/u, per100: 0.8 },
    exclamations: { message: '{count} exclamation marks in {units} words. Keep one at most.' },
    bold: { message: 'Bold used {count} times in {units} words. Keep it for the one thing a skimmer must not miss.' },
    boldLead: { message: '{count} list items in a row open with a bold label. Plain sentences often read better.' },
    emoji: { message: 'Emoji as bullets or decoration. Use words, or a plain list.' },
  },
};

export default en;

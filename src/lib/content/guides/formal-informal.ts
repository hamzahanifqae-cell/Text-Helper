import type { Guide } from "./types";

export const formalInformalGuide: Guide = {
  slug: "formal-and-informal-words-list",
  topic: "Grammar and style",
  title: "Formal vs Informal Words: 60 Swaps & Examples",
  heading: "Formal vs informal writing: 60 word swaps, with examples",
  description:
    "A list of 60 informal words and their formal equivalents, the main differences between formal and informal writing, and example sentences for emails and essays.",
  published: "2026-12-14",
  updated: "2026-12-14",
  readMinutes: 6,
  tool: "formal-informal-converter",
  toolPitch: "Paste any text and switch it between formal and informal in one click.",
  intro: [
    "You wouldn't write to a job interviewer the way you text a friend, but the difference isn't always obvious when you're staring at a blank email. Formal writing isn't about long words. It's about being precise, complete and a little more distant.",
    "This guide gives you a practical list of word swaps, and the handful of habits that make the real difference.",
  ],
  blocks: [
    {
      h: "What actually makes writing formal",
      ul: [
        "No contractions: \"do not\" instead of \"don't\", \"I am\" instead of \"I'm\".",
        "No slang or casual fillers: \"kind of\", \"stuff\", \"pretty much\", \"super\".",
        "Single verbs instead of phrasal verbs: \"investigate\" rather than \"look into\".",
        "Complete sentences, with no fragments like \"Got it, thanks!\"",
        "A more neutral tone: fewer exclamation marks, no emoji.",
      ],
      after: [
        "Informal writing does the opposite, and that's fine in the right place. A friendly email to a colleague that sounds like a legal letter can come across as cold or even annoyed.",
      ],
    },
    {
      h: "Verbs: 20 swaps",
      table: {
        head: ["Informal", "Formal"],
        rows: [
          ["ask for", "request"], ["find out", "discover / determine"], ["look into", "investigate"], ["get", "obtain / receive"],
          ["give", "provide"], ["help", "assist"], ["need", "require"], ["show", "demonstrate"],
          ["start", "commence / begin"], ["end", "conclude"], ["try", "attempt"], ["check", "verify"],
          ["fix", "resolve / repair"], ["put off", "postpone"], ["set up", "establish"], ["go up", "increase"],
          ["go down", "decrease"], ["talk about", "discuss"], ["think about", "consider"], ["make sure", "ensure"],
        ],
      },
    },
    {
      h: "Everyday words: 20 swaps",
      table: {
        head: ["Informal", "Formal"],
        rows: [
          ["a lot of", "many / a great deal of"], ["kids", "children"], ["stuff", "items / materials"], ["job", "position / role"],
          ["boss", "manager / supervisor"], ["mistake", "error"], ["chance", "opportunity"], ["enough", "sufficient"],
          ["big", "substantial / significant"], ["about", "approximately"], ["really", "very / extremely"], ["sorry", "I apologise"],
          ["thanks", "thank you"], ["anyway", "nevertheless"], ["so", "therefore"], ["but", "however"],
          ["also", "furthermore / in addition"], ["right now", "currently"], ["ASAP", "as soon as possible"], ["OK", "acceptable / agreed"],
        ],
      },
      after: [
        "A caution: \"however\" and \"therefore\" work best at the start of a sentence or after a semicolon. \"I tried; however, it failed\" is correct. \"I tried however it failed\" is not.",
      ],
    },
    {
      h: "Phrases for emails: 20 swaps",
      table: {
        head: ["Informal", "Formal"],
        rows: [
          ["Hi / Hey", "Dear Ms Khan"], ["Just checking in", "I am writing to follow up on"], ["Can you…?", "Could you please…?"],
          ["I want to", "I would like to"], ["Got your email", "Thank you for your email"], ["Sorry for the late reply", "I apologise for the delay in responding"],
          ["Let me know", "Please let me know / I look forward to hearing from you"], ["Here's the file", "Please find the file attached"],
          ["No worries", "That is no problem at all"], ["See you soon", "I look forward to meeting you"], ["Talk soon", "Kind regards"],
          ["Can't make it", "Unfortunately, I am unable to attend"], ["Just to let you know", "Please note that"], ["Sounds good", "That is acceptable"],
          ["Quick question", "I have a brief question"], ["Any updates?", "Could you please provide an update?"], ["I think", "In my view"],
          ["Cheers", "Best regards"], ["FYI", "For your information"], ["Hope you're well", "I hope this email finds you well"],
        ],
      },
    },
    {
      h: "The same email, both ways",
      p: [
        "Informal: \"Hi Tom, sorry for the late reply! Got your email about the meeting. Can't make Tuesday, but Thursday works. Let me know!\"",
        "Formal: \"Dear Mr Hughes, thank you for your email about the meeting, and I apologise for the delay in responding. Unfortunately, I am unable to attend on Tuesday, but I am available on Thursday. I look forward to hearing from you. Kind regards, Amina\"",
        "Neither is better. The first is right for a colleague you know well; the second for a client, a job application or anyone you've never met.",
      ],
    },
    {
      h: "Don't overdo it",
      p: [
        "The most common mistake in formal writing is going too far: \"Pursuant to your correspondence, I hereby endeavour to ascertain…\" Nobody writes like that, and it's harder to read. Formal should still be clear. If a plain word is precise, use it. \"Use\" is fine; \"utilise\" rarely adds anything.",
      ],
    },
  ],
  faq: [
    {
      question: "Are contractions allowed in formal writing?",
      answer:
        "Traditionally no, and most academic and legal writing still avoids them. In modern business emails, an occasional contraction is usually fine and sounds friendlier.",
    },
    {
      question: "Is \"Hi\" acceptable in a formal email?",
      answer:
        "For a first contact, a job application or anyone senior, \"Dear [name]\" is safer. \"Hi [name]\" is widely accepted in everyday business emails once you've been in touch.",
    },
    {
      question: "What's the difference between formal and polite?",
      answer:
        "You can be polite and informal (\"Thanks so much, that's really kind!\") or formal and rude. Formality is about structure and word choice; politeness is about tone and consideration.",
    },
  ],
  related: ["tone-changer", "grammar-checker", "paraphrasing-tool"],
};

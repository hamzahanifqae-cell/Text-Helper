import type { Guide } from "./types";

export const titleCaseGuide: Guide = {
  slug: "title-case-rules",
  topic: "Posts and headlines",
  title: "Title Case Rules: APA, MLA, Chicago and AP",
  heading: "Title case rules: which words to capitalize in a title",
  description:
    "Which words to capitalize in a title, how APA, MLA, Chicago and AP differ on words like \"with\" and \"from\", and the short words people get wrong.",
  published: "2026-12-23",
  updated: "2026-12-23",
  readMinutes: 5,
  tool: "case-converter",
  toolPitch: "Paste a title to switch it to title case or sentence case, then check the short words below.",
  intro: [
    "Nearly everyone agrees on most of title case: capitalize the important words and leave the little ones alone. The arguments are about which words count as little.",
    "The major style guides differ on one main thing, which is prepositions such as \"with\", \"from\" and \"between\". Once you know your guide's rule for those, the rest is the same almost everywhere.",
  ],
  blocks: [
    {
      h: "The rules they share",
      ul: [
        "Capitalize the first word of the title, whatever it is.",
        "Capitalize the first word after a colon.",
        "Capitalize nouns, verbs, adjectives, adverbs and pronouns, even short ones: Is, Be, It, My, Not.",
        "Lowercase a, an and the in the middle of a title.",
        "Lowercase and, but, or, nor and for when they join words.",
      ],
      after: [
        "MLA, Chicago and AP also capitalize the last word of a title. APA doesn't have a separate rule for the last word.",
      ],
    },
    {
      h: "Where the style guides differ: prepositions",
      table: {
        head: ["Style", "Prepositions", "So you'd write"],
        rows: [
          ["APA (7th edition)", "Lowercase if three letters or fewer; capitalize four or more", "Tea With Friends"],
          ["AP", "Lowercase if three letters or fewer; capitalize four or more", "Tea With Friends"],
          ["Chicago (18th edition)", "Lowercase if four letters or fewer; capitalize five or more", "Tea with Friends"],
          ["MLA (9th edition)", "Lowercase, whatever the length", "Tea with Friends"],
        ],
      },
      after: [
        "Chicago's rule is new. Until the 18th edition came out in 2024, it lowercased prepositions of any length, as MLA does. Many web pages and some converters still follow the old rule, so check which edition your teacher or publisher uses.",
      ],
    },
    {
      h: "The same titles in each style",
      table: {
        head: ["APA and AP", "Chicago (18th)", "MLA"],
        rows: [
          ["Letters From Home", "Letters from Home", "Letters from Home"],
          ["Life Without Coffee", "Life Without Coffee", "Life without Coffee"],
          ["A Walk Through the City", "A Walk Through the City", "A Walk through the City"],
          ["The Bridge Between Two Towns", "The Bridge Between Two Towns", "The Bridge between Two Towns"],
          ["Notes on a Small Garden", "Notes on a Small Garden", "Notes on a Small Garden"],
        ],
      },
    },
    {
      h: "Short words that catch people out",
      table: {
        head: ["Word", "Rule", "Example"],
        rows: [
          ["Is, Are, Be", "Always capitalize; they're verbs", "What Is Enough?"],
          ["It, He, My", "Always capitalize; they're pronouns", "Leave It at the Door"],
          ["Up, Off, Out", "Capitalize when they belong to the verb", "How to Give Up Sugar"],
          ["Than, If, When", "Usually capitalized, but guides vary on the short ones", "What to Do When It Rains"],
          ["Not", "Capitalize; it's an adverb", "To Be or Not to Be"],
        ],
      },
      after: [
        "The third row is the tricky one. In \"Give Up Sugar\", \"up\" is part of the verb \"give up\". In \"A Walk up the Hill\", it's a preposition, so it's lowercase in all four styles.",
      ],
    },
    {
      h: "Hyphens and names",
      p: [
        "In a hyphenated word, capitalize the second part if it would be capitalized on its own: \"A Self-Report Study\", \"Long-Term Plans\". Guides have extra rules for special cases, so look them up if you're preparing something for publication.",
        "Keep names the way their owners write them: iPhone, eBay, NASA. Automatic converters often get these wrong. Ours turns \"NASA\" into \"Nasa\" and \"iPhone\" into \"Iphone\", so fix them by hand.",
      ],
    },
    {
      h: "Title case or sentence case?",
      p: [
        "Sentence case capitalizes only the first word and names: \"Title case rules for beginners\". It's easier to read in long headings and there's much less to get wrong. Many websites and apps use it, and so does this one.",
        "Style guides sometimes ask for both. APA uses title case for the title of your paper, but sentence case for the titles of articles and books in the reference list.",
      ],
    },
    {
      h: "How our case converter handles titles",
      p: [
        "The converter keeps a fixed list of short words in lowercase, including \"with\", \"from\", \"into\" and \"over\", and capitalizes longer prepositions such as \"through\" and \"between\". That's closest to Chicago's 18th edition. For APA or AP, capitalize four-letter prepositions such as \"With\" and \"From\" yourself.",
        "It can't tell how a word is being used, so \"how to give up sugar\" comes out as \"How to Give up Sugar\". It also leaves a short last word in lowercase. Read the result once before you use it.",
      ],
    },
    {
      h: "A quick check",
      ol: [
        "Capitalize the first word, and the last if your style asks for it.",
        "Capitalize everything that isn't an article, a short conjunction or a preposition.",
        "Apply your style's preposition rule.",
        "Look again at \"is\", \"it\" and \"be\". They're the ones most often missed.",
        "Use the same style for every heading in the document. Consistency is what readers notice.",
      ],
    },
  ],
  faq: [
    {
      question: "Is \"with\" capitalized in a title?",
      answer: "In APA and AP, yes, because it has four letters. In Chicago and MLA, no, unless it's the first or last word.",
    },
    {
      question: "Is \"is\" capitalized in a title?",
      answer: "Yes. It's short, but it's a verb, and verbs are capitalized in every major style.",
    },
    {
      question: "Is \"to\" capitalized in a title?",
      answer: "Usually not, unless it's the first word. APA, Chicago and MLA all lowercase it, including in phrases such as \"How to Cook\".",
    },
    {
      question: "Which style should I use for a blog?",
      answer: "Any of them, as long as you stick to it. If you don't want to think about prepositions at all, use sentence case.",
    },
  ],
  related: ["headline-generator", "character-counter", "text-cleaner"],
};

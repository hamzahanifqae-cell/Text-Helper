import type { Guide } from "./types";

export const wordsPerPageGuide: Guide = {
  slug: "how-many-words-per-page",
  topic: "Essays and school work",
  title: "How Many Pages Is 1,000 Words? Page Chart",
  heading: "How many words are on a page? A simple chart",
  description:
    "1,000 words is about 2 pages single-spaced or 4 double-spaced. See charts from 250 to 5,000 words, what changes the count, and how to handle a page limit.",
  published: "2026-12-23",
  updated: "2026-12-23",
  readMinutes: 3,
  tool: "word-counter",
  toolPitch: "Paste your draft to see its word count, then match it to the chart below.",
  intro: [
    "A page holds about 500 words single-spaced or 250 words double-spaced. That assumes 12-point Times New Roman, 1-inch margins and ordinary paragraphs. So 1,000 words comes to about 2 pages single-spaced, or 4 double-spaced.",
    "These are planning figures. Your own page may hold 10 or 20% more or less, and the reasons are below.",
  ],
  blocks: [
    {
      h: "Words to pages",
      table: {
        head: ["Words", "Single-spaced", "Double-spaced"],
        rows: [
          ["250", "½ page", "1 page"],
          ["500", "1 page", "2 pages"],
          ["750", "1½ pages", "3 pages"],
          ["1,000", "2 pages", "4 pages"],
          ["1,500", "3 pages", "6 pages"],
          ["2,000", "4 pages", "8 pages"],
          ["2,500", "5 pages", "10 pages"],
          ["3,000", "6 pages", "12 pages"],
          ["5,000", "10 pages", "20 pages"],
        ],
      },
      after: ["For any other length, divide your word count by 500 for single spacing or by 250 for double spacing."],
    },
    {
      h: "Pages to words",
      p: ["Use this one when your teacher gives a page count and you want a word target."],
      table: {
        head: ["Pages", "Words, single-spaced", "Words, double-spaced"],
        rows: [
          ["1", "about 500", "about 250"],
          ["2", "about 1,000", "about 500"],
          ["3", "about 1,500", "about 750"],
          ["5", "about 2,500", "about 1,250"],
          ["10", "about 5,000", "about 2,500"],
        ],
      },
    },
    {
      h: "Why your page count is different",
      ul: [
        "Font: Arial and Verdana are wider than Times New Roman, so the same essay takes more pages.",
        "Paragraphs: ten short paragraphs leave more empty space than three long ones.",
        "Headings, lists, tables and images all take room without adding many words.",
        "Paper size: A4 and US Letter have slightly different shapes, so a long document can break in different places.",
        "Spacing settings: some word processors add extra space after each paragraph by default.",
      ],
      after: [
        "Dialogue shows this clearly. A page of quick back-and-forth conversation can hold far fewer words than a page of description in exactly the same format.",
      ],
    },
    {
      h: "Is a 5-page essay single or double-spaced?",
      p: [
        "If the instructions don't say, ask, because the answer doubles the work. Academic papers in MLA and APA style are double-spaced, so a 5-page paper in either style means about 1,250 words.",
        "Check what counts as a page too. Title pages and reference lists are usually left out of the limit, but not always.",
      ],
    },
    {
      h: "If you're short of the page limit",
      p: ["Teachers know the tricks: a slightly bigger font, wider margins, 2.2 line spacing. They're easy to spot and they don't improve the essay. These do:"],
      ol: [
        "Find the paragraph with the weakest evidence and add a specific example.",
        "Look for a claim you never explained, and answer \"why?\" or \"so what?\"",
        "Add the strongest argument against your view, then respond to it.",
        "Check the question again. A missing part of the question is the most useful thing you could add.",
      ],
    },
    {
      h: "If you're over the limit",
      ol: [
        "Cut any point you can remove without changing your conclusion.",
        "Merge two examples that prove the same thing.",
        "Shorten the introduction. First drafts often take too long to get started.",
        "Only then trim single words such as \"very\", \"really\" and \"in order to\".",
      ],
      after: ["Start with whole points, not single words. Deleting one unnecessary paragraph can save more than an hour of trimming."],
    },
  ],
  faq: [
    {
      question: "How many pages is 1,500 words?",
      answer: "About 3 pages single-spaced or 6 pages double-spaced in 12-point Times New Roman with 1-inch margins.",
    },
    {
      question: "How many pages is 2,000 words?",
      answer: "About 4 pages single-spaced or 8 pages double-spaced.",
    },
    {
      question: "How many words is a 3-page essay?",
      answer: "About 750 words double-spaced, or 1,500 single-spaced.",
    },
    {
      question: "Are handwritten pages the same?",
      answer: "No. Handwriting varies too much for a standard figure. Count the words on one of your own full pages and multiply by the number of pages.",
    },
  ],
  related: ["reading-time-calculator", "text-shortener", "text-expander"],
};

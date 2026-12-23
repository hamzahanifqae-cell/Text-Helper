import type { Guide } from "./types";

export const paraphraseGuide: Guide = {
  slug: "how-to-paraphrase-without-plagiarizing",
  topic: "Essays and school work",
  title: "How to Paraphrase Without Plagiarizing",
  heading: "How to paraphrase without plagiarizing, with examples",
  description:
    "Why swapping words isn't paraphrasing, a five-step method that works, good and bad versions of the same passage, and how to cite a paraphrase.",
  published: "2026-12-23",
  updated: "2026-12-23",
  readMinutes: 5,
  tool: "paraphrasing-tool",
  toolPitch: "Compare a few ways to phrase the same idea, then write your own version and cite the source.",
  intro: [
    "Paraphrasing means explaining someone else's idea in your own words and saying whose idea it was. Both halves matter. New words without a citation are still plagiarism, and so is a citation on a sentence you barely changed.",
    "The source passages and authors on this page are invented, so there's nothing to look up. Use them to see the technique.",
  ],
  blocks: [
    {
      h: "One passage, three attempts",
      p: [
        "Source (Marlow, 2021, p. 34): \"Community gardens rarely produce enough food to replace a weekly shop. Their real value is social: they give neighbours who would otherwise never speak a regular reason to meet.\"",
        "Attempt 1, word swapping: \"Community gardens seldom grow enough food to replace a weekly shop. Their true worth is social: they give neighbours who would otherwise never talk a regular reason to meet (Marlow, 2021).\"",
        "This is the most common mistake. Four words changed, the sentences didn't, and the citation doesn't rescue it. A reader would assume the wording is yours.",
        "Attempt 2, new words but no source: \"Shared gardens matter less for the vegetables than for the conversations. People on the same street end up talking because they're there every week.\"",
        "The writing is original but the idea isn't, and nobody has been told. That's plagiarism too.",
        "Attempt 3, a real paraphrase: \"Marlow (2021) argues that we judge community gardens by the wrong measure. They won't feed a household, but they do bring together people on the same street who might never have met.\"",
        "The structure is new, the wording is new, and the credit is clear from the first word.",
      ],
    },
    {
      h: "A five-step method",
      ol: [
        "Read the passage until you could explain it to someone. If you can't, no amount of rewording will help.",
        "Look away. Close the tab or turn the page over. This is the step that does the work.",
        "Write the idea down from memory, as if you were telling a friend.",
        "Compare it with the original. Check that the meaning hasn't shifted, and look for phrases that slipped through.",
        "Add the citation now, while the page is open. \"I'll do it later\" is how sources get lost.",
      ],
    },
    {
      h: "What you can keep from the original",
      p: ["You don't have to change every word. Some words have no good substitute, and replacing them makes the sentence worse."],
      ul: [
        "Technical terms: photosynthesis, inflation, herd immunity.",
        "Names, dates and places.",
        "Ordinary short words that nobody owns.",
      ],
      after: ["A phrase the author made up, or an unusually good one, is different. Put it in quotation marks and cite it."],
    },
    {
      h: "Four ways to change the structure",
      table: {
        head: ["Move", "Original", "Paraphrase"],
        rows: [
          ["Start from the other end", "Because the harvest failed, prices doubled.", "Prices doubled after a failed harvest."],
          ["Split a long sentence", "The museum, which opened in 1910 and closed during the war, never regained its visitors.", "The museum opened in 1910. It closed during the war, and its visitors never came back."],
          ["Turn a noun into a verb", "The introduction of the tax led to a reduction in sales.", "Sales fell once the tax was introduced."],
          ["Say who did it", "Mistakes were made in the planning of the bridge.", "The planners of the bridge made mistakes."],
        ],
      },
      after: ["These are for fixing a draft that's still too close. They work best after the look-away step, not instead of it."],
    },
    {
      h: "Watch for changes in meaning",
      p: [
        "A paraphrase can be original, well cited and wrong. The usual cause is a small word that went missing.",
      ],
      ul: [
        "\"May reduce\" isn't \"reduces\".",
        "\"Some patients\" isn't \"patients\".",
        "\"Was linked to\" isn't \"caused\".",
        "\"In this sample\" isn't \"everywhere\".",
      ],
    },
    {
      h: "How to cite a paraphrase",
      p: ["Follow the style your course asks for. For the invented source above, the three most common school styles look like this:"],
      table: {
        head: ["Style", "In the text"],
        rows: [
          ["APA", "(Marlow, 2021)"],
          ["MLA", "(Marlow 34)"],
          ["Chicago, author-date", "(Marlow 2021, 34)"],
        ],
      },
      after: [
        "You also need the full entry in your reference list. APA doesn't require a page number for a paraphrase, though you can add one to help readers find the passage.",
      ],
    },
    {
      h: "Paraphrase, quote or summarize?",
      ul: [
        "Paraphrase when you need one specific idea and the exact wording doesn't matter.",
        "Quote when the wording is the point: a law, a definition, a line from a poem, or a claim you want to challenge.",
        "Summarize when you need the main idea of a whole article or chapter in a few lines.",
      ],
      after: ["In most essays, paraphrasing should do the bulk of the work. A page full of quotations shows what you've read, but not whether you understood it."],
    },
    {
      h: "Using a paraphrasing tool honestly",
      p: [
        "A tool can show you other ways to phrase a sentence, which is useful when you're stuck or writing in a second language. It doesn't make someone else's idea yours. You still need to cite the source, check the meaning, and follow your school's rules on AI, which vary a lot. If you're not sure what's allowed, ask before you hand the work in.",
      ],
    },
  ],
  faq: [
    {
      question: "How many words do I have to change?",
      answer: "There's no safe number. A sentence can have half its words replaced and still copy the structure. Write from memory and cite the source, and you won't need to count.",
    },
    {
      question: "Is paraphrasing plagiarism if I cite the source?",
      answer: "Not if the wording and the sentence structure are your own. If you've only swapped a few words, use quotation marks or rewrite it properly.",
    },
    {
      question: "Do I need to cite common knowledge?",
      answer: "Generally not. Facts found in any general reference, such as the boiling point of water at sea level, don't need a citation. If you had to look up who said it, cite it.",
    },
    {
      question: "Do I cite every sentence of a longer paraphrase?",
      answer: "Not usually, as long as it's obvious that the whole passage comes from the same source. Name the author at the start, and cite again if you bring in another source or start a new paragraph.",
    },
  ],
  related: ["text-summarizer", "text-compare", "grammar-checker"],
};

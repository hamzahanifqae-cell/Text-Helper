import type { Guide } from "./types";

/** The sample article and summaries. Word counts quoted below are checked in tests/unit/guides.test.ts. */
export const SUMMARY_SAMPLE = {
  article: [
    "When the town of Eastmoor closed its high street to cars for six months, shop owners expected the worst. Many of them relied on customers who parked outside, picked up what they needed and left. The council promised to reopen the road if takings collapsed.",
    "They didn't collapse, but the results were uneven. Cafes and the bookshop reported their busiest summer in years, helped by tables on the road and a Saturday market. The hardware shop and the dry cleaner lost trade, because their customers carry heavy or awkward things and don't want to walk far with them.",
    "Residents were divided too. Families liked the quiet, while some older people said the nearest bus stop was now too far away. In a council survey, a small majority wanted the closure to stay.",
    "The council has now settled on a compromise. The street will close to cars from Thursday to Sunday and reopen for the rest of the week, with two loading bays and a bus stop closer to the centre.",
  ],
  oneSentence:
    "After a six-month trial with mixed results, Eastmoor will close its high street to cars from Thursday to Sunday only.",
  paragraph:
    "Eastmoor closed its high street to cars for six months, and the effects were mixed. Cafes and the bookshop did well, but shops selling heavy or awkward goods lost customers, and some older residents struggled to reach the bus. A small majority still supported the closure. The council will now close the street from Thursday to Sunday only, and will add loading bays and a nearer bus stop.",
};

export const summarizeGuide: Guide = {
  slug: "how-to-summarize-an-article",
  topic: "Essays and school work",
  title: "How to Summarize an Article (With an Example)",
  heading: "How to summarize an article, with a worked example",
  description:
    "A six-step way to summarize any article, shown on a real passage: what to cut, what to keep, a one-sentence version, a paragraph version and the usual mistakes.",
  published: "2026-12-23",
  updated: "2026-12-23",
  readMinutes: 5,
  tool: "text-summarizer",
  toolPitch: "Paste an article to get a short version, then check it against the original using the steps here.",
  intro: [
    "A summary answers one question: what did this say? It doesn't cover what you thought of it, or every example the writer used.",
    "The usual mistake is to go through the article paragraph by paragraph, shortening each one. That gives you a smaller article. A summary starts from the main point and keeps only what supports it.",
  ],
  blocks: [
    {
      h: "Six steps",
      ol: [
        "Read the whole thing once without taking notes. You can't tell what matters until you've seen the end.",
        "Write the main point in one sentence, from memory.",
        "Go back and mark the two to four points that hold it up.",
        "Leave out examples, quotations, repeated points and background, unless the main point makes no sense without them.",
        "Write it up in your own words, main point first.",
        "Check it against the original. Is anything wrong, missing, or added by you?",
      ],
    },
    {
      h: "A worked example",
      p: ["Here's a short article we made up for this guide. It's 170 words long.", ...SUMMARY_SAMPLE.article],
    },
    {
      h: "What stays and what goes",
      table: {
        head: ["Detail", "Keep it?", "Why"],
        rows: [
          ["The street closed for six months", "Yes", "It's what the article is about"],
          ["Customers used to park outside", "No", "Background"],
          ["Some shops gained and others lost", "Yes", "It explains the compromise"],
          ["The Saturday market", "No", "One example of why cafes did well"],
          ["Older residents and the bus stop", "Yes, in the longer version", "It led to a change in the plan"],
          ["Closed Thursday to Sunday from now on", "Yes", "It's the outcome"],
        ],
      },
    },
    {
      h: "The one-sentence summary (20 words)",
      level: "h3",
      p: [SUMMARY_SAMPLE.oneSentence],
    },
    {
      h: "The paragraph summary (68 words)",
      level: "h3",
      p: [SUMMARY_SAMPLE.paragraph],
      after: [
        "The order has changed slightly, and several details have gone. Nothing has been added: there's no \"sadly\" and no \"rightly\", because the article doesn't take a side.",
      ],
    },
    {
      h: "How long should a summary be?",
      p: [
        "As long as its job requires. If your teacher or editor gives you a limit, that's the answer. If not, these are sensible starting points rather than rules:",
      ],
      table: {
        head: ["What it's for", "Rough length"],
        rows: [
          ["Telling a colleague whether to read it", "One or two sentences"],
          ["Revision notes for an article", "A short paragraph or 3 to 5 bullet points"],
          ["A summary assignment on a short article", "Around a quarter of the original, or less"],
          ["A summary of a long report", "One page"],
        ],
      },
    },
    {
      h: "Summarizing different kinds of text",
      ul: [
        "News story: the first paragraphs often hold the main facts. Check the end for what happens next.",
        "Opinion piece: summarize the argument, and make it clear that it's the writer's. \"Okafor argues that…\" is safer than stating it as fact.",
        "Research paper: read the abstract, then the discussion. Give the question, the method in a few words, the finding and its main limitation.",
        "Story or novel: who wants what, what gets in the way, and how it ends. Use the present tense.",
        "Meeting notes: decisions, who does what, and by when. Leave out the discussion.",
      ],
    },
    {
      h: "Mistakes to avoid",
      ul: [
        "Slipping in your opinion. Save it for a response or a review.",
        "Copying sentences you liked. Put them in quotation marks or reword them.",
        "Losing the doubt. If the writer said \"may\", your summary should too.",
        "Giving every point the same space. A summary should show what matters most.",
        "Forgetting to name the source. A summary needs a citation just as a quotation does.",
      ],
    },
    {
      h: "If you use a summarizer tool",
      p: [
        "It saves time on a first pass, especially for deciding what to read. Before you rely on it, check three things against the original: names and numbers, words like \"not\" and \"only\", and whether the main point is really the main point. Automatic summaries can get any of these wrong.",
      ],
    },
  ],
  faq: [
    {
      question: "What's the difference between a summary and a paraphrase?",
      answer: "A summary gives the main idea of a whole text and is much shorter. A paraphrase restates one passage in new words and is often about the same length.",
    },
    {
      question: "Should a summary include quotations?",
      answer: "Rarely. If one phrase really can't be reworded, quote it briefly. Otherwise use your own words.",
    },
    {
      question: "What tense should a summary use?",
      answer: "The present tense is common for what a writer says (\"Okafor argues\") and for the plot of a story. Use the past tense for events that happened.",
    },
    {
      question: "How do I start a summary?",
      answer: "Name the author, the title and the main point in one sentence, such as: \"In 'The Quiet Street', Lena Okafor argues that small towns gain more than they lose by limiting cars.\"",
    },
  ],
  related: ["paraphrasing-tool", "text-shortener", "word-counter"],
};

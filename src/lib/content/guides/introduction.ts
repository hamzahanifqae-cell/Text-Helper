import type { Guide } from "./types";

export const introductionGuide: Guide = {
  slug: "how-to-write-an-introduction",
  topic: "Essays and school work",
  title: "How to Write an Introduction (With Examples)",
  heading: "How to write an essay introduction, with examples",
  description:
    "How to write an introduction in three steps, with a full before-and-after example, five ways to open an essay, and the first lines worth deleting.",
  published: "2026-12-23",
  updated: "2026-12-23",
  readMinutes: 5,
  tool: "introduction-generator",
  toolPitch: "Give it your topic or draft to get an opening paragraph you can rework in your own words.",
  intro: [
    "The introduction is the hardest paragraph to write first, because it introduces something that doesn't exist yet. If you've been staring at a blank page, skip it. Write the body, then come back.",
    "When you do come back, you only need three things: a way in, a bit of context, and your main point.",
  ],
  blocks: [
    {
      h: "What an introduction has to do",
      ol: [
        "Open on the subject. The first sentence should already be about your topic, not about life in general.",
        "Give the context. Tell the reader just enough to follow the argument: which place, which period, which debate.",
        "State your main point. In an essay, that's the thesis, and it usually sits at the end of the paragraph.",
      ],
      after: ["For most school essays, that takes three to six sentences. A common guideline is about 10% of the word count, so around 100 words for a 1,000-word essay."],
    },
    {
      h: "A full example, before and after",
      p: [
        "The question: should cities make public transport free?",
        "Before: \"Since the beginning of time, people have needed to travel. Transport is a very important topic in today's society. There are many arguments for and against free public transport. In this essay I will discuss both sides and give my opinion.\"",
        "You could paste those four sentences onto almost any transport essay. The reader reaches the end without learning what this writer thinks.",
        "After: \"A bus ticket is a small cost to a commuter with a car at home and a large one to someone who has no other way to get to work. Supporters of free public transport say that removing the fare would help the second group and tempt the first out of their cars. The first claim is stronger than the second. Cities should make buses free for people on low incomes, and spend the rest of the money on running more of them.\"",
        "The new version is longer, but every sentence earns its place. It opens on a real difference between two people, explains the debate, and then takes a side that the essay can defend.",
      ],
    },
    {
      h: "Five ways to open",
      p: ["All five openings below could start an essay about whether schools should ban phones."],
    },
    {
      h: "1. A specific scene",
      level: "h3",
      p: ["\"At 8.40 every morning, a queue forms outside the school office as students hand in their phones.\" Good for narrative and persuasive essays. Keep it to a sentence or two."],
    },
    {
      h: "2. A tension",
      level: "h3",
      p: ["\"Parents want to be able to reach their children at any time. Teachers want one hour without interruptions.\" This works well when the essay weighs two sides."],
    },
    {
      h: "3. A common belief you'll question",
      level: "h3",
      p: ["\"It seems obvious that taking phones away would improve concentration.\" The word \"seems\" tells the reader that a \"but\" is coming."],
    },
    {
      h: "4. A definition that matters",
      level: "h3",
      p: ["\"A 'phone ban' can mean anything from a rule about lessons to a locked box at the gate.\" Only define a word if people disagree about it. Nobody needs a dictionary definition of \"phone\"."],
    },
    {
      h: "5. A fact with a source",
      level: "h3",
      p: ["A number makes a strong opening if you can say where it comes from. If you half remember it, or found it on a page with no source, leave it out. Teachers do check."],
    },
    {
      h: "First lines to delete",
      table: {
        head: ["If you've written", "The problem", "Try instead"],
        rows: [
          ["\"Since the dawn of time…\"", "Too broad, and usually untrue", "Start at the moment your topic starts"],
          ["\"The dictionary defines…\"", "Tells readers what they know", "Explain what people disagree about"],
          ["\"In this essay I will…\"", "Announces the point instead of making it", "Write the point itself"],
          ["\"X is a very important topic\"", "Claims importance without showing it", "Say who it affects, and how"],
          ["\"There are many opinions about X\"", "True of nearly everything", "Name the two that matter"],
        ],
      },
      after: ["One exception: in some subjects, especially the sciences, \"This paper examines…\" is normal and expected. Follow the examples your course gives you."],
    },
    {
      h: "Introductions for different kinds of writing",
      ul: [
        "Research paper: what is known, what isn't, and what you did about it. Save the results for later unless there's an abstract.",
        "Literature essay: name the author and the text in the first sentence or two, then go straight to your reading of it.",
        "Compare and contrast: introduce both things together and say what the comparison shows.",
        "Business report: lead with the finding or recommendation. Busy readers may not get to page two.",
        "Blog post: name the reader's problem and say what they'll have by the end.",
      ],
    },
    {
      h: "Check it against your conclusion",
      p: [
        "Put your introduction and conclusion side by side when you've finished. They should be about the same thing. If the conclusion makes a sharper point than the introduction, that's good news: you worked out what you think while writing. Move that point to the top and rewrite the ending.",
      ],
    },
  ],
  faq: [
    {
      question: "How many sentences should an introduction have?",
      answer: "Three to six is typical for a school essay. A dissertation or long report can need several paragraphs. Stop when the reader knows the topic, the context and your main point.",
    },
    {
      question: "Can I start an essay with a question?",
      answer: "Yes, if it's a question the reader would really want answered and your essay answers it. Avoid questions with an obvious answer, such as \"Have you ever used a phone?\"",
    },
    {
      question: "Can I start with a quotation?",
      answer: "You can, but it hands your first line to someone else. It works best when the essay goes on to discuss that quotation.",
    },
    {
      question: "Should I write the introduction first or last?",
      answer: "Write whichever gets you moving. Many people draft a rough one, write the body, and then rewrite the introduction once they know what the essay says.",
    },
  ],
  related: ["conclusion-generator", "outline-generator", "headline-generator"],
};

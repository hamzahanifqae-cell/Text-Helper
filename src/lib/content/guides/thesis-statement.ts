import type { Guide } from "./types";

export const thesisStatementGuide: Guide = {
  slug: "how-to-write-a-thesis-statement",
  topic: "Essays and school work",
  title: "Thesis Statement Examples and How to Write One",
  heading: "How to write a thesis statement, with 20 examples",
  description:
    "Turn a topic into a thesis statement in four steps. Includes 10 weak statements rewritten, 10 examples by essay type, and three quick tests for your own.",
  published: "2026-12-23",
  updated: "2026-12-23",
  readMinutes: 5,
  tool: "outline-generator",
  toolPitch: "Once you have a thesis, use it as the topic to get an outline you can rearrange.",
  intro: [
    "A thesis statement is the one sentence your essay exists to support. If a friend asked, \"So what are you saying?\", it's what you'd answer.",
    "It feels difficult because people try to write it before they've decided what they think. Decide first, and the sentence is mostly tidying up.",
  ],
  blocks: [
    {
      h: "A topic, a fact and a thesis are different things",
      table: {
        head: ["Type", "Example", "Can you argue with it?"],
        rows: [
          ["Topic", "School start times", "No, it isn't a claim"],
          ["Fact", "Many schools start before 9 a.m.", "No, you'd just look it up"],
          ["Opinion", "Early starts are horrible", "Only by saying \"I like them\""],
          ["Thesis", "Secondary schools should start later, because tired students learn less from the same lesson", "Yes, with reasons and evidence"],
        ],
      },
      after: ["The thesis is the only one that gives you an essay to write. It makes a claim and hints at the reason."],
    },
    {
      h: "How to write one in four steps",
      ol: [
        "Turn the topic into a question. \"School start times\" becomes \"Should secondary schools start later?\"",
        "Answer it in one blunt sentence, as if you were talking. \"Yes, because everyone's half asleep.\"",
        "Add the strongest reason you can support. \"Yes, because tired students learn less.\"",
        "Make it precise. Say who, where, or under what conditions, and drop \"I think\".",
      ],
      after: ["If you can't get past step two, you need more reading, not better wording."],
    },
    {
      h: "10 weak thesis statements, rewritten",
      table: {
        head: ["Weak", "Stronger"],
        rows: [
          ["Social media has good and bad effects.", "Social media helps teenagers keep friendships going, but it makes ordinary disagreements harder to leave behind."],
          ["This essay is about zoos.", "Zoos can only justify keeping large animals if they can show that their breeding programmes return animals to the wild."],
          ["Plastic is bad for the environment.", "Charging for plastic bags works better than banning them, because it changes habits without pushing shoppers to other throwaway bags."],
          ["Homework is a big debate.", "Primary schools should replace nightly homework with reading, which every family can do without a teacher's help."],
          ["Shakespeare's Macbeth is about ambition.", "In Macbeth, ambition does less damage than the fear of losing what ambition has won."],
          ["Tourism affects cities.", "Cities with housing shortages should limit short holiday lets before they limit hotels."],
          ["Working from home is popular.", "Working from home suits experienced staff better than new starters, who learn much of their job by watching others."],
          ["Sport is good for children.", "Schools should offer more non-competitive sport, because children who dislike losing often give up exercise altogether."],
          ["Fast fashion is a problem.", "Fast fashion lasts because repairs are inconvenient, so cheap local repair shops would do more than another awareness campaign."],
          ["The Industrial Revolution changed Britain.", "For many working families in Britain, the Industrial Revolution changed the working day more than it changed the wage."],
        ],
      },
      after: ["You may disagree with several of these. That's the point: they need an essay to back them up. They're examples of form, so check the evidence before you use any of them."],
    },
    {
      h: "10 examples by essay type",
      p: ["What counts as a thesis depends on the job of the essay. An explanatory essay doesn't pick a fight, but it still needs one controlling idea."],
    },
    {
      h: "Argumentative",
      level: "h3",
      ul: [
        "Voting should stay voluntary, because a forced vote tells us little about what people want.",
        "City centres should be closed to private cars at weekends, provided that buses run late enough to replace them.",
        "Exams should count for less in subjects where the real skill is revising a piece of work.",
      ],
    },
    {
      h: "Expository or explanatory",
      level: "h3",
      ul: [
        "Bread rises because yeast produces gas, gluten traps it, and heat sets the shape.",
        "A bill passes through several stages in parliament, and each one gives a different group the chance to change it.",
      ],
    },
    {
      h: "Compare and contrast",
      level: "h3",
      ul: [
        "Both novels end with a homecoming, but only one of them treats home as a place you can return to.",
        "Renting and buying carry similar monthly costs in many cities; the real difference is who pays when something breaks.",
      ],
    },
    {
      h: "Literary analysis",
      level: "h3",
      ul: [
        "In Frankenstein, the creature is most dangerous after he learns to speak, because language shows him exactly what he has been refused.",
        "The weather in Wuthering Heights does the arguing that the characters won't do out loud.",
      ],
    },
    {
      h: "Personal or narrative",
      level: "h3",
      ul: ["Learning to cook for my grandmother taught me that being useful is not the same as being in charge."],
    },
    {
      h: "Three tests for your own thesis",
      ol: [
        "The \"no, it isn't\" test. Could a sensible person disagree, or at least ask you to prove it? If not, it's a fact.",
        "The \"so what?\" test. If the answer is a shrug, add the consequence.",
        "The paragraph test. Match each body paragraph to part of the thesis. A paragraph that doesn't match either needs to go, or your thesis has changed and needs updating.",
      ],
    },
    {
      h: "Do you need three points in it?",
      p: [
        "Many students learn the version with three reasons: \"Uniforms should be optional because of cost, comfort and self-expression.\" It's a helpful frame for a short five-paragraph essay, and if your teacher asks for it, use it.",
        "In longer work it can turn the essay into a list. One claim with one strong reason usually gives you more to say.",
      ],
    },
  ],
  faq: [
    {
      question: "Where does the thesis statement go?",
      answer: "Usually at the end of the introduction, in the last sentence or two. Readers look for it there, and it leads neatly into your first body paragraph.",
    },
    {
      question: "How long should a thesis statement be?",
      answer: "One sentence is standard, and two is fine for a complicated argument. If it runs past about 40 words, you may have two ideas in there.",
    },
    {
      question: "Can a thesis statement be a question?",
      answer: "No. The question is what you're answering, and the thesis is the answer. You can ask the question just before it.",
    },
    {
      question: "Can I change my thesis while writing?",
      answer: "Yes, and it often makes the essay better. Just go back and check that the introduction, the body and the conclusion all support the new version.",
    },
  ],
  related: ["introduction-generator", "conclusion-generator", "paraphrasing-tool"],
};

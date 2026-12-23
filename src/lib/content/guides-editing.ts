import type { ToolGuideContent } from "./tool-guides";

export const EDITING_GUIDES: Record<string, ToolGuideContent> = {
  "flow-consistency-improver": {
    sections: [
      {
        h: "What an uneven draft looks like",
        p: [
          "This example was written by hand to show the problems the tool is asked to fix:",
          "\"We interviewed twelve customers in May. The clients say the app is slow. You notice it most when you open a report. The users wanted a faster search.\"",
          "Each sentence is fine alone. Together they switch between customers, clients and users, move from past tense to present and back, and change from \"we\" to \"you\".",
          "A smoother version: \"We interviewed twelve customers in May. They told us the app was slow, especially when they opened a report, and they wanted a faster search.\"",
        ],
      },
      {
        h: "Three things to check yourself",
        ul: [
          "Names for things: pick one word for each idea and keep it. Readers may assume that \"client\" and \"customer\" are different people.",
          "Tense: use the past for what happened and the present for what's still true. Changing tense is fine when the time really changes.",
          "Point of view: choose \"we\", \"you\" or \"they\" for a passage and stay with it.",
        ],
      },
      {
        h: "Go easy on linking words",
        p: [
          "Adding \"however\", \"moreover\" and \"therefore\" doesn't create flow if the ideas don't connect. Often it's better to start a sentence with something from the one before: \"We tested two layouts. The second layout was faster to use.\"",
          "If the result has a linking word at the start of nearly every sentence, delete some. Read it aloud and keep the ones you'd miss.",
        ],
      },
      {
        h: "What to compare afterwards",
        p: [
          "Check that technical terms weren't merged. In a legal or scientific text, two similar words may have separate meanings on purpose. Paste both versions into Text Compare to see every change in one place.",
        ],
      },
    ],
    faq: [
      {
        question: "Will it reorder my paragraphs?",
        answer: "It's instructed to keep your content and the order of your ideas. If the order is the problem, make an outline first and move the sections yourself.",
      },
      {
        question: "How is this different from paraphrasing?",
        answer: "Paraphrasing aims for different wording. This tool aims for smoother links between sentences and consistent tense, point of view and terms, so it should change less.",
      },
      {
        question: "Can it make several authors sound like one?",
        answer: "It can even out tense and terminology, which helps. Agree on the main terms first, then have one person read the finished document from start to end.",
      },
      {
        question: "Is my text sent anywhere?",
        answer: "Yes. When you click Generate, your text goes to TextHelper's API, which forwards it to Groq. It isn't sent while you type.",
      },
    ],
  },

  "inclusive-language-checker": {
    sections: [
      {
        h: "Wording worth a second look",
        p: ["These swaps are common in job adverts, policies and public pages. They're suggestions, not rules:"],
        ul: [
          "\"chairman\" → \"chair\" or \"chairperson\"",
          "\"manpower\" → \"staff\" or \"workforce\"",
          "\"Each employee must submit his form\" → \"Employees must submit their forms\"",
          "\"wheelchair-bound\" → \"wheelchair user\"",
          "\"the elderly\" → \"older people\"",
          "\"sanity check\" → \"quick check\"",
        ],
      },
      {
        h: "A job advert, before and after",
        p: [
          "Written by hand as an illustration. Before: \"We need a young, energetic salesman who can man the desk and work his way up.\"",
          "After: \"We're looking for a motivated salesperson to run the front desk, with room to progress.\"",
          "\"Young\" is the most important word to go. It rules people out by age, has nothing to do with doing the job, and can break discrimination law in some countries. Fixing \"salesman\" and leaving \"young\" would miss the bigger problem.",
        ],
      },
      {
        h: "When not to change the wording",
        ul: [
          "Direct quotes and titles of published works. Add them as protected phrases.",
          "Legal, medical or historical terms that have an exact meaning.",
          "How someone describes themselves. Some people prefer \"disabled person\" and others \"person with a disability\", so ask or follow their lead.",
        ],
      },
      {
        h: "Wording is only part of it",
        p: [
          "A page can use careful language and still shut people out. Check whether the requirements are really necessary, whether the text is easy to read, and whether there's a way to ask for another format. If you're writing about a particular group, feedback from someone in that group is worth more than any checker.",
        ],
      },
    ],
    faq: [
      {
        question: "Does it explain what it changed?",
        answer: "No. It highlights the changed words next to your original, but it doesn't list reasons. If a change puzzles you, look the term up before accepting it.",
      },
      {
        question: "Is \"they\" correct for one person?",
        answer: "Yes. Singular \"they\" is long established in English and accepted by major style guides, including APA. Rewriting the sentence in the plural also works.",
      },
      {
        question: "Can it check that a job advert is legal?",
        answer: "No. It only suggests wording. Discrimination law depends on the country and the role, so ask an HR or legal professional.",
      },
      {
        question: "Is my text sent anywhere?",
        answer: "Yes. When you click Generate, your text goes to TextHelper's API, which forwards it to Groq. Remove names and private details first.",
      },
    ],
  },
};

import type { ToolGuideContent } from "./tool-guides";

const FREE: { question: string; answer: string } = {
  question: "Is it free?",
  answer:
    "Yes. You can use it without an account. Each request has a character limit, and the counter under the box shows how much you've used.",
};

export const WRITING_GUIDES: Record<string, ToolGuideContent> = {
  "paraphrasing-tool": {
    sections: [
      {
        h: "When paraphrasing helps",
        ul: [
          "You've written a sentence that's correct but clunky, and you want to see it put another way.",
          "You're quoting a source in an essay and want to explain the idea in your own words (and still cite it).",
          "You're writing several similar product descriptions and don't want them all to sound the same.",
          "English isn't your first language and you'd like a more natural-sounding version to compare with yours.",
        ],
      },
      {
        h: "Paraphrasing well, with or without a tool",
        p: [
          "A good paraphrase keeps the meaning and changes the shape. It's more than swapping words for synonyms: you usually reorder the sentence, change which idea comes first, or split one long sentence into two. If you only swap words, the result often sounds odd and stays too close to the original.",
          "A useful habit: read the original, look away, and write what it said from memory. Then compare. You'll naturally use your own phrasing, and the tool's version gives you a second opinion.",
        ],
      },
      {
        h: "Paraphrasing and plagiarism",
        p: [
          "Rewording someone else's idea doesn't make it yours. In essays and articles you still need to credit the original source, even after paraphrasing. Many schools also have rules about AI tools in assignments, so check yours before using one on graded work.",
        ],
      },
    ],
    faq: [
      {
        question: "Will the paraphrase change my meaning?",
        answer:
          "It's instructed to keep the meaning and the order of your points. It can still misread a tricky sentence, so compare the result with your original before you use it.",
      },
      {
        question: "Can I paraphrase a whole essay?",
        answer:
          "You can paste several paragraphs up to the character limit. For long pieces, working a few paragraphs at a time gives you more control.",
      },
      FREE,
      {
        question: "Is paraphrasing the same as summarizing?",
        answer:
          "No. A paraphrase keeps roughly the same length and every point. A summary is shorter and keeps only the main ideas. For that, use the Text Summarizer.",
      },
    ],
  },

  "text-summarizer": {
    sections: [
      {
        h: "Choosing the right format",
        ul: [
          "Paragraph: best when you need a short summary to paste into an email, report or essay.",
          "Bullet list: good for meeting notes and articles you want to scan quickly.",
          "Key points: the most compressed option, for when you only want the headline ideas.",
        ],
        after: [
          "If you're not sure, start with bullets. They're the easiest to check against the original, and you can always turn them into a paragraph yourself.",
        ],
      },
      {
        h: "Getting a better summary",
        ul: [
          "Paste the full text, not just a few paragraphs. A summary can only cover what it's given.",
          "Remove things you don't need summarized, like navigation text, ads, or a long reference list.",
          "For very long documents, summarize each section separately, then summarize the summaries.",
          "Always check names, numbers and dates against the original. That's where small errors creep in.",
        ],
      },
      {
        h: "What makes a good summary",
        p: [
          "A good summary answers \"what's this about, and what's the main takeaway?\" in a fraction of the length. It keeps the author's conclusions, not just the topic. \"This article discusses remote work\" isn't a summary; \"Remote workers in the study were as productive as office staff but reported feeling more isolated\" is.",
        ],
      },
    ],
    faq: [
      {
        question: "Does the summarizer add information that isn't in my text?",
        answer:
          "It's instructed to use only what's in your text, without adding facts or figures. AI can still slip occasionally, so check anything important against the source.",
      },
      {
        question: "How long will the summary be?",
        answer:
          "Choose short, medium or long. These are approximate targets rather than exact word counts.",
      },
      FREE,
      {
        question: "Can I summarize a PDF?",
        answer:
          "Copy the text out of the PDF and paste it in. The tool works with plain text, so tables and images won't come across.",
      },
    ],
  },

  "text-shortener": {
    sections: [
      {
        h: "When you need a shorter version",
        ul: [
          "A form or application box has a strict word or character limit.",
          "Your email is accurate but long, and people tend not to read past the first screen.",
          "A product description needs to fit a marketplace listing.",
          "You've written a first draft and want to see how much is padding.",
        ],
      },
      {
        h: "What gets cut",
        p: [
          "The shortener goes after the parts that don't carry information: repeated points, long introductions, filler phrases and sentences that say the same thing twice. Every essential point should still be there afterwards, just in fewer words.",
          "As an example, \"I am writing to let you know that, due to the fact that our team is currently very busy, we will unfortunately not be able to send the report until next week\" might become \"Our team is busy, so the report will arrive next week.\"",
        ],
      },
      {
        h: "Shortening by hand",
        ul: [
          "Start sentences with the point, not the build-up.",
          "Cut words like \"very\", \"really\", \"just\" and \"quite\" unless they truly add something.",
          "Replace \"in order to\" with \"to\", and \"at this point in time\" with \"now\".",
          "Delete any sentence that only says what the next sentence is about to say.",
        ],
      },
    ],
    faq: [
      {
        question: "How much shorter will my text be?",
        answer:
          "It depends on how much padding there is. Wordy drafts often lose a third or more; tight writing may only shrink a little.",
      },
      {
        question: "Can I set an exact word count?",
        answer:
          "No. Check the result with the Word Counter or Character Counter, and trim the last few words by hand if you need to hit a limit exactly.",
      },
      FREE,
    ],
  },

  "text-simplifier": {
    sections: [
      {
        h: "Who simplified text is for",
        p: [
          "Plain language isn't about talking down to people. It helps everyone, including busy experts, people reading on a phone, and anyone reading in a second language. Government guidelines in several countries recommend writing public information at a level most adults can read comfortably.",
        ],
        ul: [
          "Customer emails and help pages, where confused readers mean more support tickets.",
          "Instructions and policies that staff actually need to follow.",
          "School materials and notes for younger students.",
          "Explaining technical or medical information to a general audience.",
        ],
      },
      {
        h: "Before and after",
        p: [
          "\"Pursuant to the aforementioned policy, employees are required to submit documentation substantiating their expenditure prior to reimbursement.\"",
          "Simplified: \"Under this policy, you need to send receipts for what you spent before we can pay you back.\"",
          "Same rule, half the effort to read. Notice it also speaks to the reader directly, which plain-language guides usually recommend.",
        ],
      },
      {
        h: "Checking the result",
        p: [
          "Simplifying can sometimes blur an important detail, especially in legal, medical or financial text. Read the simplified version next to the original and make sure nothing that matters has been softened or dropped. Then run both through the Readability Checker to see how much easier it scores.",
        ],
      },
    ],
    faq: [
      {
        question: "What reading level does the simplifier aim for?",
        answer:
          "A general adult reader. There's no grade setting, but results usually score noticeably higher on the Flesch Reading Ease scale than the original.",
      },
      {
        question: "Will it remove technical terms?",
        answer:
          "It replaces jargon where it can, but keeps terms that are essential to the meaning. You may want to add a short explanation of those yourself.",
      },
      FREE,
    ],
  },

  "introduction-generator": {
    sections: [
      {
        h: "What a good introduction does",
        ul: [
          "Gets the reader's attention with a question, a surprising fact from your text, or a clear problem.",
          "Tells the reader what the piece is about and why it matters to them.",
          "In an essay, ends with your thesis: the main point the rest of the essay proves.",
        ],
        after: [
          "It doesn't need to list every section or give away the conclusion. One solid paragraph is usually enough.",
        ],
      },
      {
        h: "Why write the introduction last",
        p: [
          "It sounds backwards, but many writers draft the introduction after the body. By then you know exactly what you've argued, so the introduction can promise what the piece really delivers. That's why this tool asks for your body text rather than a title: it builds the opening from what you've actually written.",
        ],
      },
      {
        h: "Example: an introduction from body text",
        p: [
          "Body text about a town's new cycle lanes, covering fewer accidents, more people cycling to work and complaints from some shop owners, might get an opening like: \"A year after the new cycle lanes opened, more people are riding to work and fewer are getting hurt. Not everyone is happy, though, and the town's shop owners have their own view of the change.\"",
          "From there, you'd tweak the wording to match your own voice and, for an essay, add your thesis sentence.",
        ],
      },
    ],
    faq: [
      {
        question: "Can it write an introduction from just a title?",
        answer:
          "No. Paste the body of your piece. The introduction should lead into what you've written, so it needs that text to work from.",
      },
      {
        question: "Can I use it for school essays?",
        answer:
          "Check your school's rules on AI tools first. A safe approach is to use the result as a model, then write your own introduction.",
      },
      FREE,
    ],
  },

  "outline-generator": {
    sections: [
      {
        h: "Two ways to use an outline",
        p: [
          "Before writing: paste rough notes or research and get a structure to write from. It's much easier to fill in an outline than to face a blank page.",
          "After writing: paste a finished draft and see its skeleton. If the outline looks messy, with points repeated or in an odd order, the draft probably reads that way too. Fix the outline, then reorder the draft to match.",
        ],
      },
      {
        h: "What a solid outline looks like",
        ul: [
          "Each top-level point is one main idea, usually one section or one body paragraph.",
          "Sub-points support the main point: evidence, examples or steps.",
          "Points at the same level are roughly the same size and importance.",
          "The order makes sense: chronological, problem then solution, or most to least important.",
        ],
      },
      {
        h: "Example: from notes to an outline",
        p: [
          "Notes about planning a garden party might turn into: Guests (invitations, dietary needs), Food (menu, who's cooking, shopping list), Setup (tables, shade, music), and Backup plan (if it rains). Suddenly a pile of notes is four clear jobs.",
        ],
      },
    ],
    faq: [
      {
        question: "Can it outline a topic I haven't written about yet?",
        answer:
          "It works from the text you paste, so give it notes, research or a rough draft. It won't invent points that aren't in your content.",
      },
      {
        question: "What format is the outline in?",
        answer:
          "A nested bullet list in Markdown, which you can paste into most editors or into the Markdown Editor to preview.",
      },
      FREE,
    ],
  },

  "tone-changer": {
    sections: [
      {
        h: "Which tone to pick",
        ul: [
          "Formal: reports, official letters, applications and anything going to someone you don't know.",
          "Casual: messages to friends and colleagues you're close with, social posts.",
          "Friendly: customer emails and community updates, where you want warmth without being sloppy.",
          "Confident: proposals and pitches, where hedging (\"I think maybe we could…\") weakens your point.",
          "Empathetic: apologies and replies to complaints or difficult news.",
          "Persuasive: sales copy and calls to action.",
          "Neutral: summaries and factual writing, where you want no particular feeling at all.",
        ],
      },
      {
        h: "The same message, three ways",
        p: [
          "Original: \"Your payment failed so we can't ship your order.\"",
          "Friendly: \"Looks like your payment didn't go through, so we haven't been able to send your order yet. Could you try again?\"",
          "Empathetic: \"We're sorry, there was a problem with your payment and your order is on hold. We know that's frustrating, and we're happy to help you sort it out.\"",
          "Formal: \"We were unable to process your payment, and your order has therefore not been dispatched. Please update your payment details to proceed.\"",
        ],
      },
      {
        h: "Getting the tone right",
        p: [
          "Tone is in the eye of the reader. What feels friendly to one person can feel too casual to another, especially across cultures. Read the result as if you were the person receiving it. Protected phrases are useful for keeping names, product terms or exact quotes unchanged while the rest is rewritten.",
        ],
      },
    ],
    faq: [
      {
        question: "Will the tone changer change my meaning?",
        answer:
          "It's instructed to keep the same meaning and information, and only change how it's said. Check the result, especially in sensitive messages.",
      },
      {
        question: "What's the difference between this and the Formal / Informal Converter?",
        answer:
          "The converter only moves between formal and informal. The Tone Changer has seven tones, including empathetic, confident and persuasive.",
      },
      FREE,
    ],
  },
};

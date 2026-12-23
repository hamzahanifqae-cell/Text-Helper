import type { Guide } from "./types";

export const activePassiveGuide: Guide = {
  slug: "active-and-passive-voice-examples",
  topic: "Grammar and style",
  title: "Active and Passive Voice: 40 Examples and Rules",
  heading: "Active and passive voice: 40 examples, with the rules",
  description:
    "Clear examples of active and passive voice in every tense, how to turn one into the other, how to spot passive sentences, and when passive is the better choice.",
  published: "2026-12-14",
  updated: "2026-12-14",
  readMinutes: 7,
  tool: "active-voice-converter",
  toolPitch: "Paste a paragraph and switch it between passive and active voice in one click.",
  intro: [
    "Most people are told at some point to \"avoid the passive voice\", usually in red pen at the end of an essay. It's decent advice, but only half the story. Passive sentences aren't wrong. They just hide who's doing the action, and sometimes that's exactly what you want.",
    "This guide shows the difference with plenty of examples, so you can recognise each voice on sight and choose the right one on purpose.",
  ],
  blocks: [
    {
      h: "The difference in one sentence",
      p: [
        "In an active sentence, the subject does the action: \"The dog chased the cat.\" In a passive sentence, the subject receives the action: \"The cat was chased by the dog.\" Same event, different focus.",
        "Passive verbs always have two parts: a form of \"be\" (is, was, has been, will be…) and a past participle (chased, written, eaten, sent). That pairing is the most reliable way to spot one.",
      ],
    },
    {
      h: "20 everyday examples",
      table: {
        head: ["Active", "Passive"],
        rows: [
          ["The chef cooked dinner.", "Dinner was cooked by the chef."],
          ["Our team won the match.", "The match was won by our team."],
          ["Sara wrote the report.", "The report was written by Sara."],
          ["The council will close the road.", "The road will be closed by the council."],
          ["Someone has stolen my bike.", "My bike has been stolen."],
          ["The teacher is marking the tests.", "The tests are being marked by the teacher."],
          ["The storm damaged the roof.", "The roof was damaged by the storm."],
          ["Millions of people watch this show.", "This show is watched by millions of people."],
          ["The manager approved the budget.", "The budget was approved by the manager."],
          ["We will announce the results on Friday.", "The results will be announced on Friday."],
          ["The company had fixed the bug.", "The bug had been fixed."],
          ["You must sign the form.", "The form must be signed."],
          ["Shakespeare wrote Hamlet.", "Hamlet was written by Shakespeare."],
          ["The kids broke the window.", "The window was broken by the kids."],
          ["Alexander Fleming discovered penicillin in 1928.", "Penicillin was discovered in 1928."],
          ["The postman delivers letters every morning.", "Letters are delivered every morning."],
          ["They are building a new hospital.", "A new hospital is being built."],
          ["The judge sentenced him to two years.", "He was sentenced to two years."],
          ["Our courier will deliver your order tomorrow.", "Your order will be delivered tomorrow."],
          ["Nobody has answered the phone.", "The phone hasn't been answered."],
        ],
      },
      after: [
        "Notice how many of the passive versions drop the \"by\" phrase entirely. That's the passive voice's main power, and its main risk: it lets you leave out who did it.",
      ],
    },
    {
      h: "Active and passive in every tense",
      p: ["Changing the voice never changes the tense. Only the shape of the verb changes."],
      table: {
        head: ["Tense", "Active", "Passive"],
        rows: [
          ["Present simple", "She writes the letters.", "The letters are written."],
          ["Present continuous", "She is writing the letters.", "The letters are being written."],
          ["Present perfect", "She has written the letters.", "The letters have been written."],
          ["Past simple", "She wrote the letters.", "The letters were written."],
          ["Past continuous", "She was writing the letters.", "The letters were being written."],
          ["Past perfect", "She had written the letters.", "The letters had been written."],
          ["Future simple", "She will write the letters.", "The letters will be written."],
          ["Future perfect", "She will have written the letters.", "The letters will have been written."],
          ["Modal", "She should write the letters.", "The letters should be written."],
        ],
      },
    },
    {
      h: "How to change passive voice to active voice",
      ol: [
        "Find the verb pair: a form of \"be\" plus a past participle. In \"The cake was eaten by the children\", that's \"was eaten\".",
        "Find who did the action. It's usually in the \"by\" phrase: the children.",
        "Make the doer the subject and put it first: \"The children…\"",
        "Use the main verb in the same tense, and put the old subject after it: \"The children ate the cake.\"",
      ],
      after: [
        "If there's no \"by\" phrase, you'll have to decide who did it. \"Mistakes were made\" becomes \"We made mistakes\" or \"The manager made mistakes\", and that choice is often the whole point of rewriting it.",
      ],
    },
    {
      h: "Spotting passive voice (and what isn't passive)",
      p: [
        "A quick test: if you can add \"by zombies\" after the verb and the sentence still makes grammatical sense, it's passive. \"The report was reviewed (by zombies)\" works, so it's passive. \"The report was long (by zombies)\" doesn't, so it isn't.",
        "Watch out for sentences that look passive but aren't:",
      ],
      ul: [
        "\"She was tired.\" Tired describes a state; nobody tired her. This is a linking verb plus an adjective.",
        "\"He was running late.\" That's the past continuous tense, which is active.",
        "\"The shop is closed.\" Usually a description of the shop's state, not an action someone is doing right now.",
      ],
    },
    {
      h: "When the passive voice is the better choice",
      ul: [
        "When the doer is unknown: \"My car was stolen last night.\"",
        "When the doer is obvious or unimportant: \"The suspect was arrested.\" (By the police, obviously.)",
        "In scientific and technical writing, where the method matters more than who did it: \"The samples were heated to 80 °C.\"",
        "When you want to keep the focus on a topic: \"The Mona Lisa was painted in the early 1500s. It is now kept in the Louvre.\"",
        "When you need to be tactful: \"The deadline was missed\" points no fingers.",
      ],
      after: [
        "Outside these cases, active voice is usually shorter and clearer, which is why most style guides prefer it for emails, essays and web pages.",
      ],
    },
    {
      h: "20 more examples from essays and work emails",
      table: {
        head: ["Passive (as often written)", "Active (clearer)"],
        rows: [
          ["It was decided that the meeting would be moved.", "We decided to move the meeting."],
          ["Your application has been received.", "We've received your application."],
          ["The data was analysed using Excel.", "I analysed the data in Excel."],
          ["It is believed by many that…", "Many people believe that…"],
          ["The issue will be looked into.", "We'll look into the issue."],
          ["The novel was set in 1920s Paris by the author.", "The author set the novel in 1920s Paris."],
          ["Payment must be made within 30 days.", "Please pay within 30 days."],
          ["A survey was conducted among 200 students.", "We surveyed 200 students."],
          ["The new policy was introduced last year.", "The school introduced the new policy last year."],
          ["Concerns were raised by several parents.", "Several parents raised concerns."],
          ["The war was won by the Allies in 1945.", "The Allies won the war in 1945."],
          ["The results are shown in Table 2.", "Table 2 shows the results."],
          ["Changes have been made to the timetable.", "We've changed the timetable."],
          ["The ball was kicked into the net by Ronaldo.", "Ronaldo kicked the ball into the net."],
          ["Your feedback is appreciated.", "We appreciate your feedback."],
          ["The keys were left on the table.", "Someone left the keys on the table."],
          ["The experiment was repeated three times.", "We repeated the experiment three times."],
          ["The bridge is being repaired by the city.", "The city is repairing the bridge."],
          ["It was argued by the author that…", "The author argued that…"],
          ["The order was cancelled by the customer.", "The customer cancelled the order."],
        ],
      },
    },
  ],
  faq: [
    {
      question: "Is passive voice grammatically wrong?",
      answer:
        "No. It's correct grammar. It's just less direct, so overusing it makes writing feel heavy. Use it on purpose, when the doer is unknown, unimportant or best left unsaid.",
    },
    {
      question: "How do I know if a sentence is passive?",
      answer:
        "Look for a form of \"be\" followed by a past participle, like \"was written\" or \"has been sent\". The \"by zombies\" test helps: if you can add \"by zombies\" after the verb and it still makes sense, it's passive.",
    },
    {
      question: "Can every sentence be made passive?",
      answer:
        "No. Only sentences with an object can. \"She laughed\" has no object, so there's nothing to move to the front.",
    },
    {
      question: "Should scientific writing use passive voice?",
      answer:
        "Traditionally yes, especially in methods sections. Many journals now accept or prefer active voice (\"We measured…\"), so check your journal or teacher's guidelines.",
    },
  ],
  related: ["grammar-checker", "paraphrasing-tool", "readability-checker"],
};

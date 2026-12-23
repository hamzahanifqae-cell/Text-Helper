import type { GuideSection } from "./tool-guides";

/**
 * Written help for category pages, keyed by category id. Results quoted for browser tools are real
 * output from running that tool on the sample text, so re-run the sample if a tool changes.
 */
export const CATEGORY_GUIDES: Record<string, GuideSection[]> = {
  counters: [
    {
      h: "One sample, every count",
      p: [
        "The sample: \"The library opens at nine on weekdays. On Saturdays it opens at ten, and it stays closed on Sundays.\"",
        "These are the results the three counters give for it:",
      ],
      ul: [
        "Words: 19, in 2 sentences and 1 paragraph.",
        "Characters: 100 with spaces, 82 without.",
        "Time: about 6 seconds to read silently, 9 seconds to say aloud.",
      ],
      after: [
        "Look at the gap between 100 and 82. Nearly a fifth of the sample is spaces, so using the wrong character count can put you well over or under a limit.",
      ],
    },
    {
      h: "Which count does your limit mean?",
      ul: [
        "Essays, articles and applications normally set a word limit. Use the Word Counter, and check whether titles, footnotes and references are included.",
        "Social posts, form fields and search descriptions set a character limit, and spaces nearly always count.",
        "Translators and some publishers charge or commission by characters without spaces. The brief should say so.",
        "Talks and videos have a time limit. Use the Reading Time Calculator and look at speaking time, not reading time.",
      ],
    },
    {
      h: "When two counters disagree",
      p: [
        "Counters make different choices about hyphenated words, numbers, symbols and emoji, so small differences are normal. If someone else is checking your limit, their counter is the one that matters. Leave a few words spare rather than landing exactly on the number.",
      ],
    },
  ],

  readability: [
    {
      h: "The same instruction, scored twice",
      p: [
        "Here's an exam notice as it might appear on a wall: \"Prior to the commencement of the examination, candidates are required to ensure that all electronic devices have been deactivated and deposited in the designated receptacle.\"",
        "And the same notice in plain words: \"Before the exam starts, switch off your phone. Put it in the box by the door.\"",
        "The Readability Checker gives them very different scores:",
      ],
      ul: [
        "Flesch Reading Ease: 15.6 for the first, 103.5 for the second. Higher is easier.",
        "Flesch-Kincaid Grade: 17.3 against 0.8. Lower is easier.",
        "Average sentence length: 25 words against 8.",
      ],
      after: [
        "The rewrite also lost something. \"All electronic devices\" became \"your phone\", so a student with a smartwatch could fairly say the notice didn't cover it. No score will catch that. Check the meaning yourself after simplifying anything.",
      ],
    },
    {
      h: "Why one word can show two percentages",
      p: [
        "Take this sample: \"Our coffee grinder grinds coffee beans evenly. The grinder is quiet, and the grinder is easy to clean.\" The word \"grinder\" appears three times.",
        "In the frequency list it shows as 27.3%, but if you check it as a keyword you get 16.7%. Both are right. The list ignores common words such as \"the\" and \"is\" before working out the share, while the keyword check divides by every word. When you compare two drafts, use the same figure for both.",
      ],
    },
    {
      h: "Which tool first?",
      ul: [
        "Use the Readability Checker when people say your text is hard work, or before you publish instructions.",
        "Use the Keyword Density Analyzer when a draft sounds repetitive and you can't tell which word is to blame.",
        "On short samples, treat both as rough. One long word can move the score of a two-sentence text a long way.",
      ],
    },
  ],

  compare: [
    {
      h: "A replacement that goes wrong",
      p: [
        "Say you want to change \"cat\" to \"dog\" in this text: \"The cat sat by the category sign. Cat food is on aisle 4.\"",
        "With whole word off, Find and Replace gives you: \"The dog sat by the dogegory sign. dog food is on aisle 4.\" With whole word on, \"category\" is left alone.",
        "There's a second problem that whole word doesn't fix. \"Cat food\" started a sentence, and its replacement is a lowercase \"dog\". If a word appears at the start of sentences, turn on case-sensitive matching and run the replacement twice, once for \"cat\" and once for \"Cat\".",
      ],
    },
    {
      h: "Finding the one change that matters",
      p: [
        "Compare \"Payment is due within 30 days.\" with \"Payment is due within 14 days.\" Text Compare marks 30 as removed and 14 as added, and leaves the rest alone.",
        "In two short sentences you'd spot that yourself. In a ten-page agreement sent back with \"just a few small edits\", you might not.",
      ],
    },
    {
      h: "Using the two together",
      ul: [
        "Keep an untouched copy of your text before a big replacement.",
        "Run Find and Replace and look through the highlighted preview.",
        "Paste the old and new versions into Text Compare. Every highlighted change should be one you meant to make.",
      ],
      after: [
        "Both tools work on plain text, so changes to bold, fonts, images or tables won't show up. For a contract, also ask for a tracked-changes version of the original document.",
      ],
    },
  ],

  privacy: [
    {
      h: "What each tool does with the same message",
      p: [
        "The sample, using invented details: \"Hi, it's Dana Reed. Email dana@example.com or call +1 555-010-7788. My order is #A4471 and I live at 12 Mill Road.\"",
        "Privacy Redactor returns: \"Hi, it's Dana Reed. Email [redacted] or call [redacted]. My order is #A4471 and I live at 12 Mill Road.\"",
        "The email address and phone number are gone. The name, order number and street address are still there, and they're enough to identify someone. That's why redacted text always needs a read-through before you share it.",
      ],
    },
    {
      h: "Where extraction gets it wrong",
      p: ["Text Extractor finds the email address in that message correctly. Its other modes show the limits of matching by pattern:"],
      ul: [
        "Hashtags: it lists #A4471, which is an order number.",
        "Numbers: it splits the phone number into pieces, because it looks for numbers and not phone numbers.",
      ],
      after: [
        "Extraction is a quick way to build a first list. Skim that list before you paste it into a spreadsheet or send anything to it.",
      ],
    },
    {
      h: "Before you share a message or log",
      ul: [
        "Run it through Privacy Redactor to remove email addresses and phone numbers.",
        "Remove names, addresses, account or order numbers, and dates of birth by hand.",
        "Look for clues in ordinary sentences, such as a job title at a named company.",
        "Check attachments and screenshots separately. These tools only read the text you paste.",
      ],
      after: [
        "Both tools run in your browser, so the original message isn't uploaded while you clean it up.",
      ],
    },
  ],

  formatting: [
    {
      h: "Two kinds of encoding that get mixed up",
      p: [
        "HTML escaping and URL encoding both replace awkward characters with codes, but they aren't interchangeable. Which one you need depends on where the text is going.",
      ],
      ul: [
        "Going into a web page: use HTML Escape. \"<b>Tom & Jo</b>\" becomes \"&lt;b&gt;Tom &amp; Jo&lt;/b&gt;\", so readers see the tags instead of bold text.",
        "Going into a link: use the URL Encoder. \"salt & pepper\" becomes \"salt%20%26%20pepper\", so the & isn't read as the start of a new setting.",
      ],
      after: [
        "A link inside a web page can need both: encode the value first, then escape the finished link when you put it in the HTML.",
      ],
    },
    {
      h: "Signs that text was encoded twice",
      ul: [
        "You see %2520 in a link. The % in %20 has been encoded again as %25.",
        "A page shows &amp;amp; or prints &quot; where a quotation mark should be.",
      ],
      after: [
        "Decode once and look at the result. If codes are still showing, decode a second time, then find the step that's encoding text that was already encoded.",
      ],
    },
    {
      h: "Where Markdown fits in",
      p: [
        "Markdown is for writing, not encoding. You type simple marks such as **bold** and the editor shows the formatted result beside it. It suits README files, notes and forum posts.",
        "Sites support slightly different versions, so tables or task lists that look right in the preview may not work everywhere. Paste a short test before you format a long document.",
      ],
    },
  ],
};

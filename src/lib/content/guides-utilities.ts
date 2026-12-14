import type { ToolGuideContent } from "./tool-guides";

const PRIVATE = {
  question: "Is my text uploaded?",
  answer: "No. This tool runs entirely in your browser, and nothing you paste is sent anywhere.",
};

export const UTILITY_GUIDES: Record<string, ToolGuideContent> = {
  "case-converter": {
    sections: [
      {
        h: "When to use each case",
        ul: [
          "Sentence case: most headings on modern websites, email subject lines, and buttons. It reads naturally and is easy to scan.",
          "Title case: book, film and article titles, and headings in more traditional or formal styles.",
          "UPPERCASE: short labels and warnings. Avoid it for whole sentences; it reads like shouting and is harder to read.",
          "lowercase: cleaning up text, usernames, tags and some design styles.",
          "Toggle case: mostly for fun, or for fixing text typed with Caps Lock on by accident.",
        ],
      },
      {
        h: "The Caps Lock rescue",
        p: [
          "We've all done it: typed a whole paragraph before noticing Caps Lock was on, so it reads \"tHE MEETING IS ON fRIDAY\". Paste it here, choose toggle case, and it flips back to \"The meeting is on Friday\". If the casing is just generally messy, lowercase first, then sentence case, usually fixes it in two clicks.",
        ],
      },
      {
        h: "Things to check afterwards",
        p: [
          "Automatic case changes don't know about names. After sentence case or lowercase, look for proper nouns like people, places, brands and acronyms. \"iPhone\", \"NASA\" and \"McDonald's\" are easy to break. Title case styles also differ: some guides capitalise every word of four letters or more, others don't, so if you're following a specific style guide, check its rules.",
        ],
      },
    ],
    faq: [
      {
        question: "What's the difference between sentence case and title case?",
        answer:
          "Sentence case capitalises only the first word and proper nouns: \"How to plant tomatoes\". Title case capitalises the main words: \"How to Plant Tomatoes\".",
      },
      {
        question: "Can I undo a change?",
        answer: "Yes. Use the undo button above the editor to step back.",
      },
      PRIVATE,
    ],
  },

  "text-cleaner": {
    sections: [
      {
        h: "Where messy text comes from",
        ul: [
          "Copying from a PDF, which often adds line breaks in the middle of sentences.",
          "Pasting from a website, which can bring HTML tags or odd spacing with it.",
          "Exporting from a spreadsheet, which leaves tabs and empty lines.",
          "Merging lists from different people, which creates duplicate lines.",
        ],
      },
      {
        h: "A good order for cleaning",
        p: [
          "If the text is really messy, do it in this order: remove HTML tags first, then extra spaces, then empty lines, then duplicate lines. Each step makes the next one work better. Removing duplicates before trimming spaces, for example, can miss lines that only differ by a trailing space.",
        ],
      },
      {
        h: "Example: cleaning a pasted list",
        p: [
          "A list pasted from an email might arrive with double spaces, blank lines between every name, and the same person twice. Remove extra spaces, then empty lines, then duplicates, and you're left with a tidy one-name-per-line list ready to paste into a spreadsheet.",
        ],
      },
    ],
    faq: [
      {
        question: "Will cleaning delete anything important?",
        answer:
          "Each operation does only what it says, and you can undo any step. It's still worth a quick look before you copy the result.",
      },
      {
        question: "Does removing extra spaces join my paragraphs?",
        answer: "No. Line breaks stay. Use Remove empty lines if you also want blank lines gone.",
      },
      PRIVATE,
    ],
  },

  "find-and-replace": {
    sections: [
      {
        h: "Handy uses",
        ul: [
          "Switching spelling between British and American English: colour to color, organise to organize.",
          "Updating a product name, price or date everywhere in a long description.",
          "Fixing a name you misspelled throughout a document.",
          "Replacing placeholder text like [NAME] in a template.",
        ],
      },
      {
        h: "Use whole word mode to avoid surprises",
        p: [
          "Without whole word matching, replacing \"cat\" with \"dog\" would also turn \"category\" into \"dogegory\". Whole word mode only matches \"cat\" on its own. It's on by default in most careful editing jobs, and worth turning on whenever the word you're replacing could appear inside longer words.",
          "Case-sensitive mode matters for names and acronyms. Replacing \"Apple\" (the company) shouldn't touch \"apple\" (the fruit), and case-sensitive matching keeps them apart.",
        ],
      },
      {
        h: "Check the preview",
        p: [
          "The highlighted preview is there for a reason. On a long document, scroll through it once before you click Replace all. It takes ten seconds and saves you from finding a strange replacement in the middle of a paragraph later.",
        ],
      },
    ],
    faq: [
      {
        question: "Does it support regular expressions?",
        answer: "No. It matches plain text, with options for case-sensitive and whole-word matching.",
      },
      {
        question: "Can I undo a replacement?",
        answer: "Yes, with the undo button above the editor.",
      },
      PRIVATE,
    ],
  },

  "text-compare": {
    sections: [
      {
        h: "When comparing text saves time",
        ul: [
          "Checking what an editor or colleague changed in your draft.",
          "Comparing two versions of a contract or policy before signing.",
          "Spotting changes between an old and new product description.",
          "Checking whether two pieces of text are really identical.",
        ],
      },
      {
        h: "Word mode or line mode?",
        p: [
          "Word mode is best for prose: it shows exactly which words were added or removed inside a sentence. Line mode is better for lists, code, addresses and long documents, where you mostly care which lines changed and word-level highlighting would be too busy.",
        ],
      },
      {
        h: "Example: spotting a changed number",
        p: [
          "Original: \"Payment is due within 30 days of the invoice date.\" Revised: \"Payment is due within 14 days of the invoice date.\" Word mode highlights 30 as removed and 14 as added. In a long contract that one change is easy to miss by eye, which is exactly why a comparison tool is worth using.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I compare two Word documents?",
        answer:
          "Copy the text from each document and paste it into the two boxes. Formatting such as bold and fonts isn't compared, only the words.",
      },
      {
        question: "Does it ignore extra spaces?",
        answer:
          "Spacing differences can show up as changes. Run both texts through the Text Cleaner first if you only care about the words.",
      },
      PRIVATE,
    ],
  },

  "list-line-tools": {
    sections: [
      {
        h: "Everyday list jobs",
        ul: [
          "Sorting a guest list or a list of names alphabetically.",
          "Removing duplicate email addresses before sending a newsletter.",
          "Numbering steps for instructions.",
          "Adding a prefix like \"- \" to turn lines into a Markdown list, or quotes and commas to turn them into code.",
          "Reversing a list that's in the wrong order, like a timeline from newest to oldest.",
        ],
      },
      {
        h: "Example: tidying a sign-up list",
        p: [
          "Paste names collected from a form, sort them A to Z, and remove duplicates. Then number the lines to see how many unique people signed up. Three clicks, and you have a clean list and a headcount.",
        ],
      },
      {
        h: "A tip on duplicates",
        p: [
          "Duplicate matching ignores letter case, so \"Sarah\" and \"sarah\" count as the same line, and the first one is kept. If lines differ only by a trailing space, run Remove extra spaces in the Text Cleaner first so they match.",
        ],
      },
    ],
    faq: [
      {
        question: "Is sorting case-sensitive?",
        answer: "No. Sorting ignores letter case, so \"apple\" and \"Apple\" sit together.",
      },
      {
        question: "How many lines can I paste?",
        answer:
          "Thousands of lines work fine. Very large lists depend on your device's memory, since everything runs in your browser.",
      },
      PRIVATE,
    ],
  },

  "text-extractor": {
    sections: [
      {
        h: "What people use it for",
        ul: [
          "Pulling every email address out of a long thread or a pasted document.",
          "Collecting all the links from a page of notes or a newsletter.",
          "Gathering hashtags from social posts to see which ones you use most.",
          "Pulling the numbers out of a block of text, such as prices or quantities.",
        ],
      },
      {
        h: "Example: emails from a thread",
        p: [
          "Paste an email chain with replies from several people and choose emails. You get a clean list of every address, each listed once, ready to paste into a contact list. Choose URLs instead and you get every link that was shared in the thread.",
        ],
      },
      {
        h: "Use it responsibly",
        p: [
          "Extracting email addresses is handy for your own contacts and work. Collecting other people's addresses to send them messages they didn't ask for is a different matter, and in many countries it breaks spam and data protection laws.",
        ],
      },
    ],
    faq: [
      {
        question: "Does it remove duplicates?",
        answer: "Yes, for emails, URLs and hashtags. Each one is listed once.",
      },
      {
        question: "Why did it miss an address?",
        answer:
          "Detection uses patterns, so unusual formats, such as addresses written as \"name at example dot com\", aren't recognised.",
      },
      PRIVATE,
    ],
  },

  "privacy-redactor": {
    sections: [
      {
        h: "When to redact before sharing",
        ul: [
          "Posting a customer email or chat log in a public forum to ask for help.",
          "Sharing support tickets or logs with a developer or another company.",
          "Pasting text into an AI chatbot or online tool.",
          "Sending examples to a colleague outside your team.",
        ],
      },
      {
        h: "What it catches, and what it doesn't",
        p: [
          "The redactor looks for email addresses and phone numbers, the two kinds of personal detail that are easiest to spot by pattern. It won't catch names, street addresses, account numbers, dates of birth or anything said in plain words, like \"I live next to the bakery on Mill Road\".",
          "Treat it as a first pass, then read through the result yourself for anything else that could identify someone.",
        ],
      },
      {
        h: "Why it runs in your browser",
        p: [
          "There's no point protecting personal data by sending it to another server first. This tool does all its work on your device, so the original text with the real details never leaves your computer.",
        ],
      },
    ],
    faq: [
      {
        question: "Does it redact names?",
        answer: "No. Only email addresses and phone numbers. Check the text for names and other details yourself.",
      },
      {
        question: "Can I recover the original from redacted text?",
        answer: "No. The details are replaced with \"[redacted]\", so keep your original if you need it.",
      },
      PRIVATE,
    ],
  },

  "markdown-editor": {
    sections: [
      {
        h: "Markdown basics in one minute",
        ul: [
          "# Heading, ## Smaller heading",
          "**bold** and *italic*",
          "- item for a bullet list, 1. item for a numbered list",
          "[link text](https://example.com) for a link",
          "`code` for inline code, and three backticks above and below for a code block",
          "> for a quote",
        ],
        after: [
          "That covers most of what people use day to day. Type it on the left and the preview on the right shows how it'll look.",
        ],
      },
      {
        h: "Where Markdown is used",
        p: [
          "README files on GitHub, notes apps like Obsidian and Notion, chat apps like Slack and Discord, forums like Reddit, and plenty of blogging platforms all use Markdown or something very close to it. Learning the basics once pays off everywhere.",
        ],
      },
      {
        h: "Tables",
        p: [
          "Tables use pipes and dashes: a header row like | Name | Age |, then | --- | --- |, then one row per line. They look fiddly to type, but the live preview makes it easy to see when you've got them right.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I export the HTML?",
        answer: "The preview shows the rendered result. Copy from the preview to paste formatted text into many editors and email apps.",
      },
      {
        question: "Is it safe to paste HTML into it?",
        answer:
          "Yes. The preview is sanitised, so scripts and other active content are removed and can't run.",
      },
      PRIVATE,
    ],
  },

  "html-escape-tool": {
    sections: [
      {
        h: "Why you'd escape HTML",
        p: [
          "If you want to show HTML code on a web page, say in a tutorial or a blog post about web design, you can't just paste it in. The browser would treat it as real HTML and run it instead of showing it. Escaping turns the special characters into entities like &lt; and &gt;, so the browser displays the code as text.",
        ],
      },
      {
        h: "The characters that matter",
        ul: [
          "< becomes &lt;",
          "> becomes &gt;",
          "& becomes &amp;",
          "\" becomes &quot;",
          "' becomes &#39;",
        ],
        after: [
          "Ampersands catch people out most often. A URL with several query parameters, like page.php?a=1&b=2, should have each & escaped when it's written inside an HTML attribute.",
        ],
      },
      {
        h: "When to unescape",
        p: [
          "Unescaping goes the other way. It's useful when you've copied text from a feed, an API or a database that's full of &amp; and &quot; and you want readable text back.",
        ],
      },
    ],
    faq: [
      {
        question: "Does escaping protect my site from attacks?",
        answer:
          "Escaping user input before showing it is an important part of preventing cross-site scripting, but security depends on doing it in the right place in your code. This tool is for one-off text, not a replacement for your framework's escaping.",
      },
      {
        question: "What's the difference between escaping and encoding a URL?",
        answer:
          "HTML escaping is for showing text safely inside a web page. URL encoding is for putting text safely inside a web address. Use the URL Encoder / Decoder for that.",
      },
      PRIVATE,
    ],
  },

  "url-encoder-decoder": {
    sections: [
      {
        h: "Why URLs need encoding",
        p: [
          "Web addresses can only contain a limited set of characters. Spaces, accented letters, and symbols like &, ? and # either aren't allowed or already mean something in a URL. Encoding swaps them for a percent sign and a code, so a space becomes %20 and & becomes %26.",
          "This matters most for search terms and other values you put into a link. If someone searches for \"salt & pepper\" and the & isn't encoded, the website may only see \"salt \" and think the rest is a separate setting.",
        ],
      },
      {
        h: "Common codes",
        ul: [
          "space: %20",
          "&: %26",
          "?: %3F",
          "#: %23",
          "/: %2F",
          "=: %3D",
        ],
      },
      {
        h: "Decoding",
        p: [
          "Decoding is handy when you're looking at a messy link in an email or analytics report, full of %20 and %3D, and want to read what it actually says. Paste it in, decode, and the readable text appears.",
        ],
      },
    ],
    faq: [
      {
        question: "Should I encode a whole URL?",
        answer:
          "Usually not. Encode only the parts you're adding, like a search term or a parameter value. Encoding the whole thing also encodes the slashes and colons that make it a working address.",
      },
      {
        question: "Why does a space sometimes appear as + instead of %20?",
        answer:
          "Some forms encode spaces as + in the query part of a URL. Both are common. This tool uses %20, which works everywhere.",
      },
      PRIVATE,
    ],
  },
};

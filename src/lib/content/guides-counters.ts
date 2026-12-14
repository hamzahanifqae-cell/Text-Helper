import type { ToolGuideContent } from "./tool-guides";

export const COUNTER_GUIDES: Record<string, ToolGuideContent> = {
  "word-counter": {
    sections: [
      {
        h: "Common word count targets",
        p: [
          "Most people reach for a word counter because someone has set a limit. Here are the ones that come up most often. They're typical figures, not rules, so always check the brief you were actually given.",
        ],
        ul: [
          "School essays: often 500 to 1,500 words, with about 10% leeway either way.",
          "University assignments: usually 1,500 to 3,000 words. Many universities exclude the reference list from the count.",
          "College application essays: the Common App personal statement has a 650-word maximum.",
          "Blog posts: anything from 600 to 2,000 words, depending on how much the topic needs.",
          "Cover letters: around 250 to 400 words, which fits on one page.",
          "Abstracts: usually 150 to 300 words.",
        ],
      },
      {
        h: "Why different counters give different numbers",
        p: [
          "If you paste the same text into two counters and get two numbers, neither is necessarily wrong. They just decide differently what a word is. Hyphenated words like \"well-known\" might count as one word or two. Numbers such as \"2026\" usually count as a word. Some counters treat \"don't\" as one word, which is what most teachers expect.",
          "Microsoft Word and Google Docs can also disagree with each other by a handful of words on a long essay. If your limit is strict, use the same counter your teacher or editor uses, and leave yourself a few words of room.",
        ],
      },
      {
        h: "Tips for cutting words without losing meaning",
        ul: [
          "Remove filler like \"really\", \"very\", \"actually\" and \"in order to\" (\"to\" does the same job).",
          "Turn passive sentences into active ones; they're almost always shorter.",
          "Swap phrases for single words: \"due to the fact that\" becomes \"because\".",
          "Cut the first sentence of a paragraph if it only announces what the paragraph is about.",
        ],
        after: [
          "If you need to trim a lot, the Text Shortener can do a first pass, and then you can put your own voice back in.",
        ],
      },
    ],
    faq: [
      {
        question: "How many pages is 1,000 words?",
        answer:
          "About 2 pages single-spaced or 4 pages double-spaced, using a 12-point font like Times New Roman with normal margins. Headings, short paragraphs and dialogue push that number up.",
      },
      {
        question: "Does the word counter count numbers and hyphenated words?",
        answer:
          "Numbers count as words. Hyphenated words are split using standard Unicode word rules, so the result can differ slightly from Microsoft Word on text with lots of hyphens.",
      },
      {
        question: "Is my text saved or sent anywhere?",
        answer:
          "No. Counting happens in your browser, and nothing you type is uploaded.",
      },
      {
        question: "How long does it take to read 1,000 words?",
        answer:
          "About 5 minutes at an average silent reading speed of 200 words per minute, or a little under 8 minutes to read aloud.",
      },
    ],
  },

  "character-counter": {
    sections: [
      {
        h: "Character limits you'll run into",
        p: [
          "Character limits are everywhere online, and going one character over usually means your text gets cut off or rejected. These are the ones people check most:",
        ],
        ul: [
          "X (Twitter) post: 280 characters on a standard account.",
          "Google search title: around 50 to 60 characters before it gets cut off.",
          "Meta description: about 150 to 160 characters shows in full on most searches.",
          "Instagram caption: up to 2,200 characters, but only the first line or two show before \"more\".",
          "SMS text message: 160 characters for plain text; emoji or special characters can drop that to 70.",
          "LinkedIn headline: 220 characters.",
        ],
        after: [
          "Platforms change these limits now and then, so if you're working right up against one, double-check in the app itself.",
        ],
      },
      {
        h: "With spaces or without?",
        p: [
          "Almost every website and app counts spaces, because a space takes up room on the screen just like a letter does. So for social posts, forms and search snippets, use the with-spaces number.",
          "The without-spaces number is mostly for academic or translation work, where a brief says something like \"no more than 2,000 characters excluding spaces\". If a limit doesn't say, assume spaces count.",
        ],
      },
      {
        h: "Why emoji can be tricky",
        p: [
          "To you, a thumbs-up with a skin tone is one symbol. Behind the scenes it's made of several pieces, and some websites count each piece separately. This counter counts what you see, so one emoji is one character. If a platform's counter disagrees, it's probably counting the hidden pieces, so leave yourself a little room when your text has a lot of emoji.",
        ],
      },
    ],
    faq: [
      {
        question: "Do spaces count as characters?",
        answer:
          "Usually, yes. Most platforms, including X, Instagram and Google, count spaces. This tool shows both numbers so you can use whichever your limit asks for.",
      },
      {
        question: "Do line breaks count?",
        answer:
          "A line break counts as one character in the with-spaces total and is left out of the without-spaces total.",
      },
      {
        question: "How many characters is 100 words?",
        answer:
          "Roughly 500 to 600 characters with spaces in ordinary English, since the average word is about 4 to 5 letters plus a space. Technical writing with long words comes out higher.",
      },
      {
        question: "Is my text uploaded?",
        answer: "No. Everything is counted in your browser.",
      },
    ],
  },

  "reading-time-calculator": {
    sections: [
      {
        h: "Where reading time estimates are useful",
        ul: [
          "Blog posts: a \"5 min read\" label helps readers decide whether to start now or save it for later.",
          "Speeches and presentations: if you've been given 10 minutes, the speaking time tells you whether to cut before you rehearse.",
          "Video and podcast scripts: speaking time is a quick way to check a script fits the slot.",
          "Newsletters and long emails: if something takes more than 3 or 4 minutes to read, it might be worth splitting.",
        ],
      },
      {
        h: "Reading speed varies more than you'd think",
        p: [
          "The 200 words per minute used here is a fair middle ground, but real people range widely. A confident reader skimming an easy article might manage 300 or more. Someone reading carefully in a second language, or working through technical material, might read half as fast.",
          "Speaking is slower than reading. Most people speak at about 120 to 150 words per minute in a presentation, and slower if they're nervous, using slides, or pausing for effect. If you're timing a speech, read it aloud once with a stopwatch; it's the only number that's really yours.",
        ],
      },
      {
        h: "Quick reference",
        ul: [
          "500 words: about 2½ minutes to read, about 4 minutes to speak.",
          "1,000 words: about 5 minutes to read, about 8 minutes to speak.",
          "1,500 words: about 7½ minutes to read, about 11½ minutes to speak.",
          "2,000 words: about 10 minutes to read, about 15½ minutes to speak.",
        ],
      },
    ],
    faq: [
      {
        question: "How many words is a 5-minute speech?",
        answer:
          "About 650 words at a typical speaking pace of 130 words per minute. If you speak quickly, it could be closer to 750.",
      },
      {
        question: "How many words is a 10-minute presentation?",
        answer:
          "Around 1,300 words, though slides, questions and pauses usually mean you need fewer words than that.",
      },
      {
        question: "Why does my reading time differ from Medium or other sites?",
        answer:
          "Each site picks its own words-per-minute figure, and some add time for images. A difference of a minute or so on a long article is normal.",
      },
    ],
  },

  "readability-checker": {
    sections: [
      {
        h: "What the scores mean in practice",
        p: [
          "Flesch Reading Ease runs from about 0 to 100, and higher is easier. As a rough guide:",
        ],
        ul: [
          "70 and above: easy. Most people can read it quickly; think popular magazines and good web copy.",
          "60 to 70: plain English. A sensible target for most websites, emails and general writing.",
          "30 to 60: fairly difficult. Typical of newspapers, reports and a lot of business writing.",
          "Below 30: hard going. Common in academic papers and legal documents.",
        ],
        after: [
          "Flesch-Kincaid Grade and Gunning Fog work the other way round: they estimate the years of schooling someone needs to follow the text easily, so lower is easier. Many style guides aim for around grade 8 for writing meant for the general public.",
        ],
      },
      {
        h: "How to make text easier to read",
        ul: [
          "Shorten long sentences. Anything over about 25 words is a good candidate to split in two.",
          "Prefer short, common words: \"use\" instead of \"utilize\", \"help\" instead of \"facilitate\".",
          "Put one idea in each sentence, and one main point in each paragraph.",
          "Use lists for steps or options instead of long chains of commas.",
          "Write in the active voice, so readers see who does what straight away.",
        ],
      },
      {
        h: "Don't chase the number",
        p: [
          "Readability formulas only look at sentence length and word length. They can't tell whether your text is clear, accurate or well organised. A medical leaflet full of short, simple words can still confuse people if it's in the wrong order. Use the score as a nudge, then read the text out loud: if you stumble, so will your reader.",
        ],
      },
    ],
    faq: [
      {
        question: "What is a good Flesch Reading Ease score?",
        answer:
          "For most websites and everyday writing, 60 to 70 is a good target. Text for a broad audience, such as public information, often aims for 70 or higher.",
      },
      {
        question: "How is Flesch Reading Ease calculated?",
        answer:
          "It uses the average number of words per sentence and syllables per word: 206.835 − 1.015 × (words ÷ sentences) − 84.6 × (syllables ÷ words). Shorter sentences and shorter words push the score up.",
      },
      {
        question: "Does the readability checker work for other languages?",
        answer:
          "The formulas were built for English. You'll still get numbers for other languages, but they won't mean much.",
      },
      {
        question: "Is my text uploaded?",
        answer: "No. All scoring runs in your browser.",
      },
    ],
  },

  "keyword-density-analyzer": {
    sections: [
      {
        h: "How to use keyword density sensibly",
        p: [
          "Years ago, people stuffed pages with the same phrase over and over to rank in search. That stopped working a long time ago, and today it can make a page read badly enough that visitors leave. Search engines look at whether a page actually answers the question, not at a target percentage.",
          "So why check density at all? Mostly to catch accidents. It's easy to repeat a word far more than you meant to, especially in product descriptions and short articles. If one word is sitting at 5% or more of a short text, it'll probably feel repetitive to a reader.",
        ],
      },
      {
        h: "What to look for in the results",
        ul: [
          "A main topic word that doesn't appear at all: it may be worth mentioning it naturally, at least once near the start.",
          "One word far ahead of everything else: try a synonym or rewrite a couple of the sentences.",
          "Repeated two- and three-word phrases: these often reveal habits like \"in order to\" or \"it is important to\".",
          "Low vocabulary variety: the text may feel samey, so mix up your word choice.",
        ],
      },
      {
        h: "A quick example",
        p: [
          "Say you've written a 200-word description of a coffee grinder and used \"grinder\" 14 times. That's 7%, and it'll read like a broken record. Swapping a few for \"it\", \"the machine\" or the product name brings it down to around 3% and makes the text much easier on the ear, without losing anything.",
        ],
      },
    ],
    faq: [
      {
        question: "What is a good keyword density for SEO?",
        answer:
          "There isn't a magic number. Write naturally for the reader. If your main keyword is above roughly 3% in a short text, read it aloud and check it doesn't sound repetitive.",
      },
      {
        question: "How is keyword density calculated?",
        answer:
          "It's the number of times a word or phrase appears, divided by the total number of words, times 100. Ten uses in 500 words is 2%.",
      },
      {
        question: "Why are words like \"the\" and \"and\" hidden?",
        answer:
          "They're common stop words that appear in almost every text, so the tool filters them out to show the words that tell you what your text is about.",
      },
    ],
  },
};

import type { Guide } from "./types";

// Limits checked 23 December 2026 against published limits from Buffer, Metricool, Ayrshare and HubSpot.
// Only figures those sources agree on are in the table; disputed ones are described in the text.
export const characterLimitsGuide: Guide = {
  slug: "social-media-character-limits",
  topic: "Posts and headlines",
  title: "Social Media Character Limits by Platform",
  heading: "Social media character limits, platform by platform",
  description:
    "Character limits for X, Instagram, LinkedIn, Threads, Bluesky and YouTube, checked in December 2026, plus where sources disagree and what gets cut off early.",
  published: "2026-12-23",
  updated: "2026-12-23",
  readMinutes: 5,
  tool: "character-counter",
  toolPitch: "Paste a post to check its length before you publish.",
  intro: [
    "Every platform cuts you off at a different point, and several hide most of a post long before you reach the official limit. This page lists both.",
    "We compared limits published by several social media scheduling tools in December 2026. Where they agree, the figure is in the table. Where they don't, we say so.",
  ],
  blocks: [
    {
      h: "The limits",
      table: {
        head: ["Platform", "What", "Limit (characters)"],
        rows: [
          ["X", "Post, free account", "280"],
          ["X", "Post, Premium account", "25,000"],
          ["Threads", "Post", "500"],
          ["Bluesky", "Post", "300"],
          ["Instagram", "Caption", "2,200"],
          ["LinkedIn", "Post", "3,000"],
          ["YouTube", "Video title", "100"],
          ["YouTube", "Video description", "5,000"],
          ["Pinterest", "Pin title", "100"],
        ],
      },
    },
    {
      h: "Where the sources disagree",
      ul: [
        "TikTok captions: we found 2,200 for videos and 4,000 for photo posts in one source, and slightly different numbers in another. Staying under 2,000 avoids the problem.",
        "Facebook posts: 63,206 is quoted most often, but at least one tool lists a much lower figure. Few posts come anywhere near either.",
        "Pinterest descriptions: some sources say 500 and others 800. Keep to 500.",
      ],
      after: ["Scheduling tools sometimes set their own lower limits, so a post that fits in the app can still be refused by the tool you publish with."],
    },
    {
      h: "The limit that matters more: the cut-off",
      p: [
        "Instagram allows 2,200 characters, but people see only about the first 125 before they have to tap \"more\". LinkedIn and Facebook shorten long posts in the feed too, at a point that depends on the screen and the layout.",
        "So write the first line as if it's the only one people will read:",
      ],
      ul: [
        "Buried: \"We've been working hard behind the scenes for the last few months and we're so excited to finally share that our new branch opens on Friday.\"",
        "Clear: \"Our new branch opens Friday. First 50 customers get free coffee.\"",
      ],
      after: ["The second version makes its point in 64 characters. The first is over the cut-off before it says when."],
    },
    {
      h: "Characters that count differently",
      ul: [
        "Links on X count as 23 characters, however long the address is.",
        "Emoji on X count as 2 characters each.",
        "Hashtags and @mentions in the text count like any other words.",
        "Spaces and line breaks count on every platform here.",
      ],
      after: [
        "Our Character Counter counts what you can see, so an emoji is 1 and a link is its full length. For an X post with links or emoji, trust the counter in the app for the final check.",
      ],
    },
    {
      h: "One announcement, three lengths",
      p: [
        "Bluesky or X: \"Free CV workshop this Saturday, 10am, Central Library. Bring a printed copy and leave with a better one. No booking needed.\"",
        "Instagram: start with that same text, then add who's running it, what to bring and how to find the room.",
        "LinkedIn: open with the reason it matters (\"Most CVs we see have the same three problems\"), describe them, and put the event details at the end.",
        "Pasting the longest version everywhere and letting it get cut off is the usual mistake. Start with the shortest version and add detail where there's room.",
      ],
    },
  ],
  faq: [
    {
      question: "Do spaces count towards the limit?",
      answer: "Yes. Spaces, punctuation and line breaks all count, so use the \"with spaces\" figure in the Character Counter.",
    },
    {
      question: "What's the character limit on X without Premium?",
      answer: "280 characters. Links count as 23 each and emoji as 2 each.",
    },
    {
      question: "Should I use the whole limit?",
      answer: "Only if you need it. The limit is a maximum, not a target. If the first line does the job, stop there.",
    },
    {
      question: "How current are these limits?",
      answer: "We checked them on 23 December 2026. Platforms change limits without much notice, so confirm in the app if you're close to one.",
    },
  ],
  related: ["word-counter", "text-shortener", "headline-generator"],
};

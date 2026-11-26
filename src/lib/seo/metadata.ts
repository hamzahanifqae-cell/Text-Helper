import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import type { ToolMeta } from "@/lib/registry/tools";

/**
 * Page-specific descriptions. These are hypotheses about what the page is
 * for, written from the tool's actual behavior. They are not keyword lists.
 */
const TOOL_DESCRIPTIONS: Record<string, string> = {
  "word-counter":
    "Count words, sentences, paragraphs, and lines in pasted text. The page also shows characters and a reading-time estimate, and explains how spaces, punctuation, emoji, and text without spaces are counted.",
  "character-counter":
    "Count characters with spaces and without spaces. Emoji and accented letters count as one character. Spaces and line breaks are included only in the with-spaces total.",
  "reading-time-calculator":
    "Estimate silent reading time at 200 words per minute and speaking time at 130 words per minute. Both are averages for straightforward English and will differ for technical or non-English text.",
  "case-converter":
    "Convert text to uppercase, lowercase, sentence case, title case, or toggle case. Includes a before-and-after example and notes on letters that have no uppercase form.",
  "text-cleaner":
    "Remove extra spaces, empty lines, duplicate lines, and HTML tags from pasted text. Extra spaces collapse to a single space; blank lines stay until you remove them as a separate step.",
  "active-voice-converter":
    "Free passive to active voice converter, and active to passive. Paste sentences and get them rewritten in the other voice, e.g. \"The report was reviewed by the team\" becomes \"The team reviewed the report.\"",
  "conclusion-generator":
    "Free conclusion generator for essays, articles, and reports. Paste your text and get one closing paragraph that sums up your points without adding new claims.",
  "formal-informal-converter":
    "Free formalizer: convert informal to formal text, or formal to informal. Paste an email or message and rewrite it in a professional register or a casual one.",
};

/**
 * Search-result titles for tools whose registry name differs from how people
 * search for them (seen in Search Console, November 2026). The on-page H1
 * keeps the registry title.
 */
const TOOL_SEO_TITLES: Record<string, string> = {
  "active-voice-converter": "Passive to Active Voice Converter (and Active to Passive)",
  "conclusion-generator": "Conclusion Generator: Free Essay Conclusion Writer",
  "formal-informal-converter": "Informal to Formal & Formal to Informal Converter",
};

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const socialTitle = input.absoluteTitle ? input.title : `${input.title} | ${siteConfig.name}`;
  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: { canonical: input.path },
    openGraph: {
      url: input.path,
      title: socialTitle,
      description: input.description,
    },
    twitter: {
      title: socialTitle,
      description: input.description,
    },
  };
}

export function toolPageMetadata(tool: ToolMeta): Metadata {
  return pageMetadata({
    title: TOOL_SEO_TITLES[tool.slug] ?? tool.title,
    description: TOOL_DESCRIPTIONS[tool.slug] ?? tool.shortDescription,
    path: `/tools/${tool.slug}`,
  });
}

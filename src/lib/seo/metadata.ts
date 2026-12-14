import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import type { ToolMeta } from "@/lib/registry/tools";

/**
 * Page-specific descriptions. These are hypotheses about what the page is
 * for, written from the tool's actual behavior. They are not keyword lists.
 */
const TOOL_DESCRIPTIONS: Record<string, string> = {
  "word-counter":
    "Free word counter: count words, sentences, paragraphs, and characters as you type, with reading time. Explains how spaces, emoji, and punctuation are counted.",
  "character-counter":
    "Count characters with spaces and without spaces. Emoji and accented letters count as one character. Spaces and line breaks are included only in the with-spaces total.",
  "reading-time-calculator":
    "Estimate how long text takes to read (200 words per minute) or say out loud (130 wpm). Paste a speech, script, or article and get both times instantly.",
  "case-converter":
    "Convert text to uppercase, lowercase, sentence case, title case, or toggle case. Includes a before-and-after example and notes on letters that have no uppercase form.",
  "text-cleaner":
    "Free text cleaner: remove extra spaces, empty lines, duplicate lines, and HTML tags from pasted text. Extra spaces collapse to a single space.",
  "active-voice-converter":
    "Free passive to active voice converter that also turns active into passive. Paste sentences, pick a direction, and see the result with a tense table and examples.",
  "conclusion-generator":
    "Free AI conclusion generator for essays, reports, and blog posts. Paste your text and get a closing paragraph that sums up your points without new claims.",
  "formal-informal-converter":
    "Free formalizer: convert informal to formal text, or formal to informal. Rewrite an email, message, or essay in a professional or casual register in one click.",
  "text-expander":
    "Free paragraph expander and text lengthener. Paste a short sentence or paragraph and get a longer version that explains your points in more detail, without new facts.",
  "grammar-checker":
    "Free grammar checker for spelling, punctuation, repeated words, and US/UK spelling. Checks run in your browser, with optional AI suggestions when you ask for them.",
  "ai-text-humanizer":
    "Rewrite stiff, robotic, or generic wording into a clearer and more natural tone. It changes wording and tone only; it does not bypass AI detectors.",
  "paraphrasing-tool":
    "Free AI paraphrasing tool. Reword sentences and paragraphs while keeping the same meaning, so you can avoid repetition or find a clearer way to say something.",
  "text-simplifier":
    "Rewrite complicated text in simpler, clearer language. Useful for plain-English summaries, instructions, and explaining technical writing to a general reader.",
  "text-shortener":
    "Shorten text while keeping every key point. Paste a long paragraph, email, or description and get a tighter version to help you meet a word limit.",
  "tone-changer":
    "Change the tone of your writing to formal, casual, friendly, confident, or another style. Paste a message and rewrite it for a different audience.",
  "flow-consistency-improver":
    "Improve how your writing flows: smoother transitions between sentences and consistent tense and terms across a paragraph or essay, with your meaning kept.",
  "inclusive-language-checker":
    "Free inclusive language checker. Rewrites unnecessarily gendered, ableist, or exclusionary wording with inclusive alternatives and highlights each change.",
  "headline-generator":
    "Free AI headline generator. Paste your article or post and get several headline and title options to choose from, based on what the content actually says.",
  "introduction-generator":
    "Free AI introduction generator. Paste your essay, article, or report and get an opening paragraph that sets up the topic using your own content.",
  "outline-generator":
    "Free AI outline generator. Turn notes, a draft, or an article into a nested bullet outline of its points, ready to reorganize an essay or blog post.",
  "text-summarizer":
    "Free AI text summarizer. Paste an article, report, or notes and summarize it as a short paragraph, a bullet list, or key points.",
  "ai-writing-pattern-analysis":
    "Experimental writing-style analysis: sentence length variation, repetition, and other signals in your text. It describes patterns and is not an AI-detection verdict.",
  "readability-checker":
    "Free readability checker. Get Flesch Reading Ease, Flesch-Kincaid grade level, and Gunning Fog scores for your text, with a plain explanation of each.",
  "keyword-density-analyzer":
    "Free keyword density checker. See word frequency, repeated two- and three-word phrases, and the density of each keyword in your text.",
  "find-and-replace":
    "Find and replace words or phrases in any text online, with a preview before you apply the change. Runs in your browser, so your text stays on your device.",
  "text-compare":
    "Compare two texts and highlight additions, deletions, and changes. A free online diff checker for drafts, documents, and code snippets.",
  "list-line-tools":
    "Sort lines alphabetically, reverse, number, remove duplicates, and add or remove prefixes and suffixes. Free list tools that run in your browser.",
  "text-extractor":
    "Extract email addresses, URLs, hashtags, and numbers from any block of text. Paste a document or web page and copy out just the parts you need.",
  "privacy-redactor":
    "Find and redact email addresses and phone numbers in text before you share it. Runs in your browser, so the text is not uploaded anywhere.",
  "markdown-editor":
    "Free online Markdown editor with a live, sanitized preview. Write headings, lists, links, and code blocks and see the formatted result as you type.",
  "html-escape-tool":
    "Escape or unescape HTML entities online. Convert <, >, &, and quotes into safe entities for code samples, or turn entities back into plain characters.",
  "url-encoder-decoder":
    "Encode or decode URL components online. Convert spaces and special characters to percent-encoding, or decode an encoded link back into readable text.",
};

/**
 * Search-result titles for tools whose registry name differs from how people
 * search for them (seen in Search Console, November and December 2026). The on-page H1
 * keeps the registry title.
 */
const TOOL_SEO_TITLES: Record<string, string> = {
  "active-voice-converter": "Free Passive to Active Voice Converter & Active to Passive",
  "conclusion-generator": "Free AI Conclusion Generator for Essays & Paragraphs",
  "formal-informal-converter": "Free Informal to Formal & Formal to Informal Converter",
  "text-expander": "Free Paragraph Expander & Text Lengthener",
  "word-counter": "Free Word Counter: Words, Characters & Pages",
  "character-counter": "Character Counter With and Without Spaces",
  "reading-time-calculator": "Reading Time & Speech Length Calculator",
  "grammar-checker": "Free Grammar Checker & Punctuation Fixer",
  "paraphrasing-tool": "Free Paraphrasing Tool: Reword Text Online",
  "text-simplifier": "Text Simplifier: Rewrite in Plain English",
  "text-shortener": "Text Shortener: Make Text Shorter & Concise",
  "tone-changer": "Tone Changer: Rewrite Text in Any Tone",
  "flow-consistency-improver": "Improve Sentence Flow & Transitions",
  "inclusive-language-checker": "Inclusive Language Checker & Rewriter",
  "headline-generator": "Free Headline & Title Generator",
  "introduction-generator": "Free Introduction Paragraph Generator",
  "outline-generator": "Free Outline Generator for Essays & Articles",
  "text-summarizer": "Free Text Summarizer: Summarize Any Text",
  "readability-checker": "Readability Checker: Flesch Score & Grade",
  "keyword-density-analyzer": "Keyword Density Checker & Word Frequency",
  "text-cleaner": "Text Cleaner: Remove Extra Spaces & Lines",
  "case-converter": "Case Converter: Upper, Lower, Title Case",
  "find-and-replace": "Find and Replace Text Online",
  "text-compare": "Text Compare: Find Differences Between Texts",
  "list-line-tools": "Sort Lines, Remove Duplicates & Number Lists",
  "text-extractor": "Extract Emails, URLs & Hashtags From Text",
  "privacy-redactor": "Redact Emails & Phone Numbers From Text",
  "markdown-editor": "Online Markdown Editor With Live Preview",
  "html-escape-tool": "HTML Escape & Unescape Tool",
  "url-encoder-decoder": "URL Encoder & Decoder Online",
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

/** Search-result descriptions for category hubs. The visible card text stays in the registry. */
export const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  counters:
    "Free text counters: count words, characters with and without spaces, sentences, and paragraphs, and estimate reading and speaking time. All run in your browser.",
  rewriting:
    "Free AI rewriting tools: paraphrase, simplify, shorten or expand text, change tone, switch passive and active voice, and generate introductions and conclusions.",
  readability:
    "Check how easy your text is to read with Flesch and Gunning Fog scores, and analyze word frequency and keyword density. Free tools that run in your browser.",
  compare:
    "Find and replace words across a text with a preview, or compare two versions side by side and highlight every addition, deletion, and change.",
  privacy:
    "Extract emails, URLs, hashtags, and numbers from text, or redact email addresses and phone numbers before sharing. Runs in your browser, nothing is uploaded.",
  formatting:
    "Free formatting tools: a Markdown editor with live preview, an HTML entity escape and unescape tool, and a URL encoder and decoder for links and query strings.",
};

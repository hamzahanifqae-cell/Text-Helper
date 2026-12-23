import type { FaqItem } from "@/components/seo/faq-section";

/** Groups on the guides page, in display order. */
export const GUIDE_TOPICS = ["Essays and school work", "Grammar and style", "Posts and headlines"] as const;
export type GuideTopic = (typeof GUIDE_TOPICS)[number];

export interface GuideBlock {
  h: string;
  /** "h2" by default; "h3" for a sub-section. */
  level?: "h2" | "h3";
  p?: string[];
  ul?: string[];
  ol?: string[];
  table?: { head: string[]; rows: string[][] };
  after?: string[];
}

export interface Guide {
  slug: string;
  topic: GuideTopic;
  /** Search title (the site name is appended). */
  title: string;
  /** Visible H1. */
  heading: string;
  description: string;
  published: string;
  updated: string;
  readMinutes: number;
  /** The tool this guide supports: linked near the top and at the end. */
  tool: string;
  toolPitch: string;
  intro: string[];
  blocks: GuideBlock[];
  faq: FaqItem[];
  /** Other tools worth linking at the end. */
  related: string[];
}

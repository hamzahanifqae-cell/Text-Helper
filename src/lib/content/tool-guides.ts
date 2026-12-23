import type { FaqItem } from "@/components/seo/faq-section";
import { COUNTER_GUIDES } from "./guides-counters";
import { WRITING_GUIDES } from "./guides-writing";
import { EDITING_GUIDES } from "./guides-editing";
import { UTILITY_GUIDES } from "./guides-utilities";

export interface GuideSection {
  h: string;
  p?: string[];
  ul?: string[];
  /** Paragraphs after the list. */
  after?: string[];
}

export interface ToolGuideContent {
  sections: GuideSection[];
  faq: FaqItem[];
}

/** Hand-written guides for tool pages, keyed by tool slug. */
export const TOOL_GUIDES: Record<string, ToolGuideContent> = {
  ...COUNTER_GUIDES,
  ...WRITING_GUIDES,
  ...EDITING_GUIDES,
  ...UTILITY_GUIDES,
};

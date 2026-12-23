import type { Guide } from "./types";
import { activePassiveGuide } from "./active-passive";
import { conclusionGuide } from "./conclusion";
import { formalInformalGuide } from "./formal-informal";
import { wordsPerPageGuide } from "./words-per-page";
import { characterLimitsGuide } from "./character-limits";
import { headlinesGuide } from "./headlines";

export { GUIDE_TOPICS } from "./types";
export type { Guide, GuideBlock } from "./types";

/** Writing guides at /guides/{slug}, newest first. Each one supports a tool. */
export const GUIDES: Guide[] = [
  wordsPerPageGuide,
  characterLimitsGuide,
  headlinesGuide,
  activePassiveGuide,
  conclusionGuide,
  formalInformalGuide,
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);

/** Guides that support a given tool, for "Read the guide" links on tool pages. */
export const guidesForTool = (toolSlug: string) => GUIDES.filter((g) => g.tool === toolSlug);

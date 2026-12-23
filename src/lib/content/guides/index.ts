import type { Guide } from "./types";
import { activePassiveGuide } from "./active-passive";
import { conclusionGuide } from "./conclusion";
import { formalInformalGuide } from "./formal-informal";
import { wordsPerPageGuide } from "./words-per-page";
import { characterLimitsGuide } from "./character-limits";
import { headlinesGuide } from "./headlines";
import { formalEmailGuide } from "./formal-email";
import { introductionGuide } from "./introduction";
import { thesisStatementGuide } from "./thesis-statement";
import { paraphraseGuide } from "./paraphrase";
import { summarizeGuide } from "./summarize";
import { titleCaseGuide } from "./title-case";

export { GUIDE_TOPICS } from "./types";
export type { Guide, GuideBlock } from "./types";

/** Writing guides at /guides/{slug}, newest first. Each one supports a tool. */
export const GUIDES: Guide[] = [
  introductionGuide,
  thesisStatementGuide,
  paraphraseGuide,
  summarizeGuide,
  formalEmailGuide,
  titleCaseGuide,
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

# TextHelper SEO strategy (December 2026)

Site: https://texthelper.online · Stack: Next.js (App Router), cPanel deploy · 32 tools in 9 categories, no blog yet

## Data sources and what is verified

| Source | Status |
|---|---|
| Google Search Console (last 3 months) | **Verified.** All clicks, impressions and positions below. |
| Live site crawl (`audit.py`, 44 sitemap URLs) and word counts | **Verified.** Run 14 Dec 2026. |
| Google search results for core queries | **Verified** for which competitors rank; not for their traffic. |
| Search volume and keyword difficulty | **Not available yet.** No Google Ads account in Supermetrics, no Ahrefs/Semrush. Left blank rather than guessed. Connect Google Ads to fill them in with Keyword Planner data. |
| PageSpeed / Core Web Vitals | **Not measured.** API quota exhausted on audit day; Search Console shows "No data". |

## 1. Current position (Search Console, last 3 months)

- **16 clicks, 2,121 impressions, CTR 0.8%, average position 64.**
- 47 pages indexed, 5 not indexed (4 redirects, 1 icon file; none is a problem).
- Technically clean: no broken internal links, correct canonicals, HTTPS/www redirects, Open Graph and structured data (WebApplication, FAQPage, BreadcrumbList, ItemList) everywhere.

| Page | Impressions | Position |
|---|---|---|
| /tools/active-voice-converter | 663 | 84 |
| /tools/conclusion-generator | 463 | 86 |
| /tools/formal-informal-converter | 310 | 57 |
| / | 262 | 8.5 (brand searches) |
| /tools/text-summarizer | 87 | 75 |
| /tools/character-counter | 69 | 58 |
| /tools/headline-generator | 48 | **8.5** |

Verified search demand (queries with impressions): "conclusion generator" (72), "ai conclusion generator" (46), "conclusion paragraph generator" (46), "passive to active voice converter" (43), "active to passive voice converter" (42), "essay conclusion generator" (42), "formal to informal converter" (7, at position 17.9).

## 2. Competitors

Seen in Google results for "passive to active voice converter free", "conclusion generator for essays free" and "free online word counter":

grammarly.com · quillbot.com · prowritingaid.com · originality.ai · scalenut.com · linguix.com · hyperwriteai.com · ahrefs.com/writing-tools · surferseo.com · template.net · wordcounter.net · capitalizemytitle.com · ratatype.com · miniwebtool.com · aiapply.co · geekflare.com · charactercountonline.com · convertcase.net

**Pattern:** the AI-tool results are dominated by very strong domains (Grammarly, QuillBot, Ahrefs, Surfer) that each have one thin landing page per tool, sometimes with low character limits (Scalenut 200 characters, Linguix 500). Utility tools (counters, case converters) are dominated by long-established single-purpose sites.

**Realistic angle for TextHelper:** we can't beat Grammarly on domain strength in the short term. We can beat their *pages*: worked examples, tables, honest limits, no sign-up, privacy (local tools run in the browser), and grammar explainers that the big tool pages don't have.

## 3. Keyword targets

| Primary keyword | Secondary | Intent | Page | Evidence | Priority |
|---|---|---|---|---|---|
| passive to active voice converter | active to passive voice converter, free | Tool | /tools/active-voice-converter | GSC 663 impressions, pos 84 | **P1** |
| conclusion generator | essay / paragraph / AI conclusion generator | Tool | /tools/conclusion-generator | GSC 463 impressions, pos 86 | **P1** |
| formal to informal converter | informal to formal | Tool | /tools/formal-informal-converter | GSC pos 17.9 | **P1** |
| headline generator | title generator | Tool | /tools/headline-generator | GSC pos 8.5 | **P1** (protect and grow) |
| text summarizer | summarize text, paragraph summarizer | Tool | /tools/text-summarizer | GSC pos 75 | P2 |
| character counter | character count with spaces | Tool | /tools/character-counter | GSC pos 58 | P2 |
| word counter | count words online | Tool | /tools/word-counter | competitive | P3 |
| active and passive voice examples | passive voice rules | Informational | guide (proposed) | supports the P1 tool | P2 |
| how to write a conclusion paragraph | conclusion examples | Informational | guide (proposed) | supports the P1 tool | P2 |

## 4. Keyword gap analysis

| Gap | Who covers it | TextHelper today | Recommendation |
|---|---|---|---|
| **Grammar and writing guides** ("active vs passive voice examples", "how to write a conclusion", "formal vs informal words list") | grammarly.com/blog, scribbr, prowritingaid blog | **Built (14 Dec): /guides/ with 3 guides** | Topics 1, 3 and 5 from the list below (970–1,520 words each), with Article, Breadcrumb and FAQ schema. Linked from the header, mobile menu, footer, sitemap and a "Read the guide" box on each matching tool page. |
| Thin tool pages | — | **Fixed this round:** 22 pages expanded to 480–850 words with FAQs | Keep every tool page above roughly 500 words of real help. |
| Generic page titles ("Word Counter \| TextHelper") | Competitors use descriptive titles | **Fixed this round:** 26 new titles | Review CTR in GSC after 4 weeks. |
| Tool variants people search for ("essay conclusion generator", "conclusion for research paper") | Grammarly offers a tone setting | One generic tool | Consider an "essay type" option (argumentative / research / narrative) in the conclusion generator. That's a product change, so it's your call. |
| Comparison pages ("quillbot alternative free") | many | none | Only if honest and kept current. P3. |

## 5. Changes made (11–14 Dec 2026)

| Change | Pages |
|---|---|
| Rich guides, examples and FAQs added | active voice, conclusion generator, formal–informal (1,170–1,630 words) |
| Guides and FAQs added to thin pages | 22 tool pages (from 260–380 words to 480–850) |
| Home page "Popular tools" now links the 3 priority tools + headline generator | / |
| Related-tool links added | grammar checker, paraphrasing tool, summarizer, outline generator |
| **New SEO titles for 26 tool pages** (all ≤ 60 characters with the brand) | all tools without a custom title |
| Sitemap resubmitted; indexing requested for 8 key pages | Search Console |

## 6. Thirty guide topics (for the proposed /guides/ section)

Each one links to its tool in the first paragraph and again at the end. Intent is informational, with a tool action.

| # | Title | Primary keyword | Tool it supports | Outline | P |
|---|---|---|---|---|---|
| 1 | Active vs Passive Voice: 50 Examples | active and passive voice examples | active voice | rules, 50 pairs, tenses | P1 |
| 2 | How to Change Passive Voice to Active Voice | how to change passive to active | active voice | 4 steps, mistakes | P1 |
| 3 | How to Write a Conclusion Paragraph (With Examples) | how to write a conclusion | conclusion | structure, 5 examples | P1 |
| 4 | Essay Conclusion Examples for Every Essay Type | essay conclusion examples | conclusion | argumentative, research, narrative… | P1 |
| 5 | Formal vs Informal Writing: 100 Word Swaps | formal and informal words list | formal–informal | table of swaps | P1 |
| 6 | How to Write a Formal Email | how to write a formal email | formal–informal | template, phrases | P2 |
| 7 | How to Write a Strong Introduction | how to write an introduction | introduction | hooks, thesis | P2 |
| 8 | How to Write a Thesis Statement | thesis statement examples | introduction | formula, examples | P2 |
| 9 | How to Paraphrase Without Plagiarising | how to paraphrase | paraphrasing | method, citing | P2 |
| 10 | How to Summarize an Article | how to summarize an article | summarizer | steps, example | P2 |
| 11 | How Many Words Is a 5-Page Essay? | how many words is 5 pages | word counter | page/word table | P1 |
| 12 | How Many Pages Is 1,000 Words? | 1000 words is how many pages | word counter | spacing/font table | P1 |
| 13 | How Long Is a Paragraph? | how many sentences in a paragraph | word counter | by type | P2 |
| 14 | Character Limits for Every Social Platform (2027) | social media character limits | character counter | table | P1 |
| 15 | Meta Title and Description Length Guide | meta description length | character counter | pixels vs characters | P2 |
| 16 | Title Case Rules (AP, APA, Chicago) | title case rules | case converter | style comparison | P2 |
| 17 | Sentence Case vs Title Case | sentence case vs title case | case converter | when to use | P3 |
| 18 | What Is a Good Flesch Reading Ease Score? | flesch reading ease score | readability | ranges, examples | P2 |
| 19 | How to Make Writing Easier to Read | how to improve readability | readability, simplifier | 10 tips | P2 |
| 20 | Plain Language Writing Guide | plain language examples | simplifier | before/after | P3 |
| 21 | How to Write Catchy Headlines (40 Formulas) | headline formulas | headline | formulas, examples | P1 |
| 22 | How to Write an Essay Outline | essay outline template | outline | template | P2 |
| 23 | How to Change the Tone of Your Writing | tone of writing examples | tone changer | 7 tones, examples | P3 |
| 24 | How to Shorten an Essay Without Losing Meaning | how to reduce word count | shortener | 12 tactics | P2 |
| 25 | How to Make an Essay Longer (Properly) | how to make an essay longer | expander | honest tactics | P2 |
| 26 | Common Grammar Mistakes and How to Fix Them | common grammar mistakes | grammar checker | 20 mistakes | P2 |
| 27 | Who vs Whom, Affect vs Effect, and 20 Other Pairs | commonly confused words | grammar checker | table | P3 |
| 28 | How to Compare Two Documents for Changes | compare two documents | text compare | methods | P3 |
| 29 | How to Remove Line Breaks and Extra Spaces | remove line breaks from text | text cleaner | PDF copy fixes | P3 |
| 30 | Inclusive Language Examples for the Workplace | inclusive language examples | inclusive checker | swaps table | P3 |

## 7. Internal linking strategy

1. **Tool ↔ guide pairs:** every guide links to one main tool; every tool page links to its 1–2 guides in a "Learn more" line.
2. **Category hubs:** /categories/* list their tools and, once guides exist, their guides.
3. **Home page:** "Popular tools" now includes the priority tools; later add a "Writing guides" row.
4. **Related tools:** keep 3 per page, chosen for user intent rather than alphabetically (updated this round for 4 pages).

## 8. 90-day roadmap

| Weeks | Technical / on-page | Content | Measurement |
|---|---|---|---|
| 1–2 | Watch CTR on the 26 new titles; run PageSpeed on home and the 3 priority tools; request indexing for /guides/ | Guides 1, 3, 5 published (done 14 Dec) | Baseline: 16 clicks, 2,121 impressions, position 64 |
| 3–4 | Add FAQ/HowTo structured data to guides; link tools ↔ guides | Guides 2, 4, 11, 12, 14 | Priority tools reach position < 50 |
| 5–8 | Consider the conclusion-generator "essay type" option | Guides 21, 6, 7, 9, 10, 18 | Impressions ×2 vs baseline |
| 9–12 | Refresh the lowest-CTR titles; check the GSC index report | Guides 13, 15, 16, 19, 22, 24–26 | 60+ clicks/month; 3+ tools in the top 20 |

**Publishing rhythm:** 2 guides a week, human-checked.

**KPIs, monthly from GSC and GA4 only:** organic clicks, impressions, CTR, average position, indexed pages, queries in the top 10/20, tool uses from organic visits (GA4 event "generate" or "copy" as the conversion).

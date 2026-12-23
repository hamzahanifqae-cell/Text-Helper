import { describe, expect, it } from "vitest";
import { GUIDES, GUIDE_TOPICS, type Guide } from "@/lib/content/guides";
import { SUMMARY_SAMPLE } from "@/lib/content/guides/summarize";
import { getTool } from "@/lib/registry/tools";
import { toTitleCase } from "@/lib/tools/caseConversion";

const words = (text: string) => text.trim().split(/\s+/).length;
const allText = (g: Guide) =>
  [
    ...g.intro,
    ...g.blocks.flatMap((b) => [b.h, ...(b.p ?? []), ...(b.ul ?? []), ...(b.ol ?? []), ...(b.table ? [...b.table.head, ...b.table.rows.flat()] : []), ...(b.after ?? [])]),
    ...g.faq.flatMap((f) => [f.question, f.answer]),
  ].join(" ");

describe.each(GUIDES.map((g) => [g.slug, g] as const))("guide %s", (_slug, g) => {
  it("links only to tools that exist", () => {
    for (const slug of [g.tool, ...g.related]) expect(getTool(slug), slug).toBeTruthy();
    expect(GUIDE_TOPICS).toContain(g.topic);
  });

  it("has unique headings and well-formed tables", () => {
    const headings = g.blocks.map((b) => b.h);
    expect(new Set(headings).size).toBe(headings.length);
    for (const b of g.blocks) for (const row of b.table?.rows ?? []) expect(row.length, b.h).toBe(b.table!.head.length);
  });

  it("has a search-friendly title and description, and enough text", () => {
    expect(g.title.length).toBeLessThanOrEqual(47);
    expect(g.description.length).toBeLessThanOrEqual(170);
    expect(words(allText(g))).toBeGreaterThan(550);
  });

  it("shows an honest reading time", () => {
    expect(g.readMinutes).toBe(Math.ceil(words(allText(g)) / 200));
  });
});

describe("facts quoted in the guides", () => {
  it("has unique slugs", () => {
    expect(new Set(GUIDES.map((g) => g.slug)).size).toBe(GUIDES.length);
  });

  it("states the right word counts in the summary example", () => {
    const text = allText(GUIDES.find((g) => g.slug === "how-to-summarize-an-article")!);
    expect(text).toContain(`It's ${words(SUMMARY_SAMPLE.article.join(" "))} words long`);
    expect(text).toContain(`one-sentence summary (${words(SUMMARY_SAMPLE.oneSentence)} words)`);
    expect(text).toContain(`paragraph summary (${words(SUMMARY_SAMPLE.paragraph)} words)`);
  });

  it("describes the case converter as it really behaves", () => {
    expect(toTitleCase("how to give up sugar")).toBe("How to Give up Sugar");
    expect(toTitleCase("tea with friends")).toBe("Tea with Friends");
    expect(toTitleCase("a walk through the city from the bridge between two towns")).toBe("A Walk Through the City from the Bridge Between Two Towns");
    expect(toTitleCase("walking into the woods over there")).toBe("Walking into the Woods over There");
    expect(toTitleCase("NASA and the iPhone")).toBe("Nasa and the Iphone");
    expect(toTitleCase("who is it for")).toBe("Who Is It for");
  });
});

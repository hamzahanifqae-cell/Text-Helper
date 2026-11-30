// Relative imports only: next.config.ts loads this file to build redirects.
import { CATEGORIES } from "./categories";
import { TOOLS } from "./tools";

/**
 * A category with one tool has no page of its own. Its address redirects to
 * that tool, so the site does not publish a hub that only repeats one card.
 */
export function singleToolSlug(categoryId: string): string | undefined {
  const tools = TOOLS.filter((t) => t.category === categoryId);
  return tools.length === 1 ? tools[0]?.slug : undefined;
}

export function hasCategoryPage(categoryId: string): boolean {
  return TOOLS.some((t) => t.category === categoryId) && singleToolSlug(categoryId) === undefined;
}

/** Where a link to this category should go. */
export function categoryHref(categoryId: string): string {
  const slug = singleToolSlug(categoryId);
  return slug ? `/tools/${slug}` : `/categories/${categoryId}`;
}

/** Permanent redirects from one-tool category addresses to their tool. */
export function singleToolCategoryRedirects(): Array<{ source: string; destination: string }> {
  return CATEGORIES.flatMap((c) => {
    const slug = singleToolSlug(c.id);
    return slug ? [{ source: `/categories/${c.id}`, destination: `/tools/${slug}` }] : [];
  });
}

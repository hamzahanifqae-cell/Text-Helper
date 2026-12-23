import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { CATEGORIES, getCategory } from "@/lib/registry/categories";
import { getTool, getToolsByCategory, isOptionalAiLocalTool, type ToolMeta } from "@/lib/registry/tools";
import { hasCategoryPage, singleToolSlug } from "@/lib/registry/category-links";
import { ToolCard } from "@/components/tools/tool-card";
import { GuideSections } from "@/components/tools/tool-guide";
import { CATEGORY_GUIDES } from "@/lib/content/category-guides";
import { guidesForTool } from "@/lib/content/guides";
import { AdSlot } from "@/components/ads/ad-slot";
import { JsonLd } from "@/components/seo/json-ld";
import { CATEGORY_DESCRIPTIONS, pageMetadata } from "@/lib/seo/metadata";
import { categorySchema } from "@/lib/seo/schema";
import { adsenseConfig } from "@/lib/config/site";

export function generateStaticParams() {
  return CATEGORIES.filter((c) => hasCategoryPage(c.id)).map((c) => ({ category: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: categoryId } = await params;
  const category = getCategory(categoryId);
  if (!category || !hasCategoryPage(category.id)) return {};
  return pageMetadata({
    title: `Browse ${category.title}`,
    description: CATEGORY_DESCRIPTIONS[category.id] ?? category.description,
    path: `/categories/${category.id}`,
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: categoryId } = await params;
  const category = getCategory(categoryId);
  if (!category) notFound();
  // next.config.ts redirects these first; this is the fallback.
  const onlySlug = singleToolSlug(category.id);
  if (onlySlug) permanentRedirect(`/tools/${onlySlug}`);
  const tools = getToolsByCategory(category.id);
  const help = CATEGORY_GUIDES[category.id];
  const guides = tools.flatMap((tool) => guidesForTool(tool.slug));

  return (
    <div className="container-page py-10 sm:py-14">
      <JsonLd data={categorySchema(category, tools)} />
      <nav className="mb-4 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground">Home</Link>
        {" / "}
        <Link href="/tools" className="hover:text-foreground">Tools</Link>
        {" / "}
        <span aria-current="page">{category.title}</span>
      </nav>
      <h1 className="section-heading">{category.title}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        For {category.audience.charAt(0).toLowerCase() + category.audience.slice(1)}
      </p>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{category.choose}</p>
      {getTool(category.startSlug) ? (
        <p className="mt-3 text-sm">
          <Link href={`/tools/${category.startSlug}`} className="font-medium text-primary hover:underline">
            Start with {getTool(category.startSlug)?.title}
          </Link>
        </p>
      ) : null}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
      <section className="mt-10" aria-labelledby="compare-heading">
        <h2 id="compare-heading" className="text-lg font-semibold">
          Compare the {tools.length} tools
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
          What each tool does, and whether the text you paste leaves your browser.
        </p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Tool</th>
                <th scope="col" className="px-4 py-3 font-semibold">What it does</th>
                <th scope="col" className="px-4 py-3 font-semibold">Where your text goes</th>
              </tr>
            </thead>
            <tbody>
              {tools.map((tool) => (
                <tr key={tool.slug} className="border-t border-border align-top">
                  <th scope="row" className="px-4 py-3 font-medium">
                    <Link href={`/tools/${tool.slug}`} className="text-primary hover:underline">
                      {tool.title}
                    </Link>
                  </th>
                  <td className="px-4 py-3 text-muted-foreground">{tool.shortDescription}</td>
                  <td className="px-4 py-3 text-muted-foreground">{textDestination(tool)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          The <Link href="/privacy" className="text-primary hover:underline">privacy page</Link> lists every
          tool by where its text is processed.
        </p>
      </section>
      {help || guides.length > 0 ? (
        <div className="reading-grid mt-12 border-t border-border pt-10">
          {help ? (
            <div className="prose-tool">
              <GuideSections sections={help} />
            </div>
          ) : null}
          {guides.length > 0 ? (
            <aside aria-label="Related guides">
              <div className="side-sticky side-card">
                <h2 className="side-title">Related guides</h2>
                <ul className="mt-3 flex flex-col gap-3.5">
                  {guides.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/guides/${g.slug}`} className="font-medium leading-snug text-primary hover:underline">
                        {g.heading}
                      </Link>
                      <p className="mt-0.5 text-sm text-muted-foreground">{g.readMinutes} min read</p>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          ) : null}
        </div>
      ) : null}
      <AdSlot slot="category-bottom" className="mt-10" enabled={adsenseConfig.enabled} clientId={adsenseConfig.clientId} />
    </div>
  );
}

function textDestination(tool: ToolMeta): string {
  if (isOptionalAiLocalTool(tool.slug)) {
    return "Stays in your browser. Sent to Groq through TextHelper only if you click the optional AI control.";
  }
  if (tool.kind === "ai") {
    return "Sent to Groq through TextHelper when you click generate or rewrite. Not sent while you type.";
  }
  return "Stays in your browser.";
}

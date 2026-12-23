import { ToolMeta } from "@/lib/registry/tools";
import { ToolIcon } from "@/components/tools/tool-icon";
import { Badge } from "@/components/ui/badge";
import { getCategory } from "@/lib/registry/categories";
import { hasCategoryPage } from "@/lib/registry/category-links";
import { JsonLd } from "@/components/seo/json-ld";
import { RelatedTools } from "@/components/seo/related-tools";
import { FaqSection, type FaqItem } from "@/components/seo/faq-section";
import { guidesForTool } from "@/lib/content/guides";
import { toolSchema } from "@/lib/seo/schema";
import Link from "next/link";

export function ToolPageLayout({
  tool,
  children,
  instructions,
  heading,
  faq = [],
}: {
  tool: ToolMeta;
  children: React.ReactNode;
  instructions: React.ReactNode;
  /** H1 text when people search for the tool by a different name than its registry title. */
  heading?: string;
  faq?: FaqItem[];
}) {
  // One-tool categories redirect to the tool, so they are left out of the trail.
  const category = hasCategoryPage(tool.category) ? getCategory(tool.category) : undefined;
  return (
    <div className="container-page py-8 sm:py-10">
      <JsonLd data={toolSchema(tool, category, faq)} />
      <nav className="mb-4 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        {" / "}
        <Link href="/tools" className="hover:text-foreground">
          Tools
        </Link>
        {category && (
          <>
            {" / "}
            <Link href={`/categories/${category.id}`} className="hover:text-foreground">
              {category.title}
            </Link>
          </>
        )}
        {" / "}
        <span aria-current="page">{tool.title}</span>
      </nav>

      <div className="tool-heading mb-2 flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <ToolIcon name={tool.icon} className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-3xl font-semibold sm:text-4xl">{heading ?? tool.title}</h1>
            <p className="mt-1 max-w-2xl text-muted-foreground">{tool.shortDescription}</p>
          </div>
        </div>
        <div className="flex gap-2">
          {tool.kind === "ai" ? <Badge>Uses AI</Badge> : <Badge variant="outline">Runs instantly - no AI</Badge>}
          {tool.experimental && <Badge variant="warning">Experimental</Badge>}
        </div>
      </div>

      <div className="workspace-shell">{children}</div>

      <div className="reading-grid mt-12 border-t border-border pt-10">
        <div className="prose-tool">
          {instructions}
          {faq.length > 0 && <FaqSection items={faq} />}
        </div>
        <aside aria-label="Guides and related tools">
          <div className="side-sticky flex flex-col gap-4">
            {guidesForTool(tool.slug).map((g) => (
              <Link key={g.slug} href={`/guides/${g.slug}`} className="side-card group block bg-accent/40 hover:border-primary">
                <span className="side-title">Read the guide</span>
                <span className="mt-2 block font-semibold leading-snug group-hover:text-primary">{g.heading}</span>
                <span className="mt-1.5 block text-sm text-muted-foreground">{g.readMinutes} min read</span>
              </Link>
            ))}
            <RelatedTools slug={tool.slug} />
          </div>
        </aside>
      </div>
    </div>
  );
}

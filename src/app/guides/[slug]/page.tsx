import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, getGuide, type GuideBlock } from "@/lib/content/guides";
import { getTool } from "@/lib/registry/tools";
import { pageMetadata } from "@/lib/seo/metadata";
import { absoluteUrl } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqSection } from "@/components/seo/faq-section";
import { GuideCard } from "@/components/guides/guide-card";
import { ToolIcon } from "@/components/tools/tool-icon";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  return pageMetadata({ title: guide.title, description: guide.description, path: `/guides/${guide.slug}` });
}

const dateLabel = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function Block({ block }: { block: GuideBlock }) {
  const Heading = block.level === "h3" ? "h3" : "h2";
  return (
    <section>
      <Heading id={anchor(block.h)}>{block.h}</Heading>
      {block.p?.map((t) => <p key={t}>{t}</p>)}
      {block.ul && (
        <ul>
          {block.ul.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
      {block.ol && (
        <ol>
          {block.ol.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
      )}
      {block.table && (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {block.table.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.table.rows.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell, i) => (
                    <td key={i}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {block.after?.map((t) => <p key={t}>{t}</p>)}
    </section>
  );
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const tool = getTool(guide.tool);
  const related = guide.related.map((s) => getTool(s)).filter((t): t is NonNullable<typeof t> => Boolean(t));
  const url = absoluteUrl(`/guides/${guide.slug}`);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Guides", item: absoluteUrl("/guides") },
          { "@type": "ListItem", position: 3, name: guide.heading, item: url },
        ],
      },
      {
        "@type": "Article",
        headline: guide.heading,
        description: guide.description,
        datePublished: guide.published,
        dateModified: guide.updated,
        url,
        mainEntityOfPage: url,
        author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
        publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      },
    ],
  };

  const contents = [
    ...guide.blocks.filter((b) => b.level !== "h3").map((b) => ({ id: anchor(b.h), label: b.h })),
    { id: "faq-heading", label: "Frequently asked questions" },
  ];
  // Same topic first, then the rest. Starting after the current guide spreads the links across all guides.
  const position = GUIDES.indexOf(guide);
  const more = [...GUIDES.slice(position + 1), ...GUIDES.slice(0, position)]
    .sort((a, b) => Number(b.topic === guide.topic) - Number(a.topic === guide.topic))
    .slice(0, 3);
  const toolCard = tool ? (
    <div className="side-card bg-accent/40">
      <p className="side-title">Try it yourself</p>
      <p className="mt-2 font-semibold">{tool.title}</p>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{guide.toolPitch}</p>
      <Link href={`/tools/${tool.slug}`} className="mt-3.5 inline-flex min-h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover">
        <ToolIcon name={tool.icon} className="h-4 w-4" />
        Open the tool
      </Link>
    </div>
  ) : null;

  return (
    <div className="container-page py-8 sm:py-12">
      <JsonLd data={schema} />
      <nav className="mb-6 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground">Home</Link>
        {" / "}
        <Link href="/guides" className="hover:text-foreground">Guides</Link>
        {" / "}
        <span aria-current="page">{guide.heading}</span>
      </nav>
      <div className="reading-grid">
        <article>
          <header className="border-b border-border pb-7">
            <p className="eyebrow">{guide.topic}</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-[2.6rem]">{guide.heading}</h1>
            <p className="mt-4 text-sm text-muted-foreground">
              Updated <time dateTime={guide.updated}>{dateLabel(guide.updated)}</time> · {guide.readMinutes} min read
            </p>
          </header>
          <div className="prose-tool article-lead mt-7">
            {guide.intro.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <details className="side-card mt-6 lg:hidden">
            <summary className="cursor-pointer text-sm font-semibold">In this guide</summary>
            <Contents items={contents} className="mt-2" />
          </details>
          <div className="mt-6 lg:hidden">{toolCard}</div>
          <div className="prose-tool article-body mt-10">
            {guide.blocks.map((b) => (
              <Block key={b.h} block={b} />
            ))}
            <FaqSection items={guide.faq} />
          </div>
        </article>
        <aside className="hidden lg:block" aria-label="Guide contents and tool">
          <div className="side-sticky flex flex-col gap-4">
            <div className="side-card">
              <p className="side-title">In this guide</p>
              <Contents items={contents} className="mt-2" />
            </div>
            {toolCard}
          </div>
        </aside>
      </div>
      {related.length > 0 && (
        <section className="mt-14 border-t border-border pt-10">
          <h2 className="text-2xl font-bold">Tools that help with this</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {related.map((t) => (
              <li key={t.slug}>
                <Link href={`/tools/${t.slug}`} className="guide-card">
                  <h3>{t.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{t.shortDescription}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="mt-12">
        <h2 className="text-2xl font-bold">Keep reading</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {more.map((g) => (
            <GuideCard key={g.slug} guide={g} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Contents({ items, className }: { items: { id: string; label: string }[]; className?: string }) {
  return (
    <ul className={`toc ${className ?? ""}`}>
      {items.map((i) => (
        <li key={i.id}>
          <a href={`#${i.id}`}>{i.label}</a>
        </li>
      ))}
    </ul>
  );
}

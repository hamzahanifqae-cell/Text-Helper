import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, getGuide, type GuideBlock } from "@/lib/content/guides";
import { getTool } from "@/lib/registry/tools";
import { pageMetadata } from "@/lib/seo/metadata";
import { absoluteUrl } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqSection } from "@/components/seo/faq-section";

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

function Block({ block }: { block: GuideBlock }) {
  const Heading = block.level === "h3" ? "h3" : "h2";
  return (
    <section>
      <Heading className={block.level === "h3" ? "text-base font-semibold" : "text-lg font-semibold"}>{block.h}</Heading>
      {block.p?.map((t) => <p key={t}>{t}</p>)}
      {block.ul && (
        <ul>
          {block.ul.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
      {block.ol && (
        <ol className="list-decimal pl-5">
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

  const ToolBox = () =>
    tool ? (
      <div className="not-prose my-6 rounded-xl border border-border bg-accent/40 p-4">
        <p className="text-sm font-semibold">Try it: {tool.title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{guide.toolPitch}</p>
        <Link href={`/tools/${tool.slug}`} className="mt-3 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground! no-underline! hover:opacity-90">
          Open the {tool.title}
        </Link>
      </div>
    ) : null;

  return (
    <div className="container-page max-w-3xl py-10">
      <JsonLd data={schema} />
      <nav className="mb-4 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground">Home</Link>
        {" / "}
        <Link href="/guides" className="hover:text-foreground">Guides</Link>
        {" / "}
        <span aria-current="page">{guide.heading}</span>
      </nav>
      <article className="prose-tool">
        <h1 className="text-3xl font-semibold sm:text-4xl">{guide.heading}</h1>
        <p className="text-sm text-muted-foreground">
          Updated {dateLabel(guide.updated)} · {guide.readMinutes} min read
        </p>
        {guide.intro.map((t) => (
          <p key={t}>{t}</p>
        ))}
        <ToolBox />
        {guide.blocks.map((b) => (
          <Block key={b.h} block={b} />
        ))}
        <FaqSection items={guide.faq} />
        <ToolBox />
        {related.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold">Related tools</h2>
            <ul>
              {related.map((t) => (
                <li key={t.slug}>
                  <Link href={`/tools/${t.slug}`} className="text-primary underline">
                    {t.title}
                  </Link>
                  : {t.shortDescription}
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}

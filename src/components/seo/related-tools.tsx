import Link from "next/link";
import { getRelatedTools } from "@/lib/seo/related-tools";

export function RelatedTools({ slug }: { slug: string }) {
  const related = getRelatedTools(slug);
  if (related.length === 0) return null;

  return (
    <section className="side-card" aria-labelledby="related-tools-heading">
      <h2 id="related-tools-heading" className="side-title">
        Related tools
      </h2>
      <ul className="mt-3 flex flex-col gap-3.5">
        {related.map((tool) => (
          <li key={tool.slug}>
            <Link href={`/tools/${tool.slug}`} className="font-medium text-primary hover:underline">
              {tool.title}
            </Link>
            <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{tool.shortDescription}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

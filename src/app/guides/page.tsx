import Link from "next/link";
import { GUIDES } from "@/lib/content/guides";
import { getTool } from "@/lib/registry/tools";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Writing Guides: Grammar, Essays and Style",
  description:
    "Practical writing guides with real examples: active and passive voice, how to write a conclusion, formal vs informal words, and more. Each one pairs with a free tool.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <div className="container-page max-w-3xl py-10">
      <nav className="mb-4 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground">Home</Link>
        {" / "}
        <span aria-current="page">Guides</span>
      </nav>
      <h1 className="text-3xl font-semibold sm:text-4xl">Writing guides</h1>
      <p className="mt-2 text-muted-foreground">
        Short, practical guides with plenty of examples. Each one goes with a free tool, so you can learn the
        rule and then try it on your own text.
      </p>
      <ul className="mt-8 grid gap-4">
        {GUIDES.map((g) => {
          const tool = getTool(g.tool);
          return (
            <li key={g.slug} className="rounded-xl border border-border p-5 transition hover:border-primary">
              <Link href={`/guides/${g.slug}`} className="block">
                <h2 className="text-lg font-semibold">{g.heading}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{g.description}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {g.readMinutes} min read{tool ? ` · Goes with the ${tool.title}` : ""}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

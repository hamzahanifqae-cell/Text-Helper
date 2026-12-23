import Link from "next/link";
import { GuideCard } from "@/components/guides/guide-card";
import { GUIDES, GUIDE_TOPICS } from "@/lib/content/guides";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Writing Guides: Grammar, Essays and Style",
  description:
    "Practical writing guides with real examples: words per page, character limits, headlines, conclusions, active and passive voice, and formal English.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <div className="container-page py-8 sm:py-12">
      <nav className="mb-6 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground">Home</Link>
        {" / "}
        <span aria-current="page">Guides</span>
      </nav>
      <header className="max-w-2xl">
        <h1 className="text-4xl font-bold sm:text-5xl">Writing guides</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Clear answers with plenty of examples. Learn the rule, then try it on your own text with a free tool.
        </p>
      </header>
      {GUIDE_TOPICS.map((topic) => (
        <section key={topic} className="mt-11">
          <h2 className="text-xl font-bold">{topic}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {GUIDES.filter((g) => g.topic === topic).map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </section>
      ))}
      <section className="prose-tool mt-14 max-w-3xl border-t border-border pt-10">
        <h2>Where to start</h2>
        <ul>
          <li>
            <strong>Working to a limit?</strong> Read{" "}
            <Link href="/guides/how-many-words-per-page">how many words are on a page</Link> for essays, or the{" "}
            <Link href="/guides/social-media-character-limits">character limits by platform</Link> for posts.
          </li>
          <li>
            <strong>Finishing an essay?</strong> Start with{" "}
            <Link href="/guides/how-to-write-a-conclusion">how to write a conclusion</Link>, then look for passive
            sentences with the <Link href="/guides/active-and-passive-voice-examples">active and passive guide</Link>.
          </li>
          <li>
            <strong>Writing for work?</strong> Use the{" "}
            <Link href="/guides/formal-and-informal-words-list">formal and informal word swaps</Link> for emails, and
            the <Link href="/guides/how-to-write-a-headline">headline guide</Link> for articles and announcements.
          </li>
        </ul>
        <h2>About these guides</h2>
        <p>
          Example sentences are made up to show a point unless a guide says otherwise. Facts that can change, such as
          platform limits, show the date they were checked. School and workplace rules differ, so follow your own
          instructions where they don&apos;t match ours.
        </p>
        <p>
          Spotted a mistake? <Link href="/contact">Tell us</Link> which guide it&apos;s in and we&apos;ll look at it.
        </p>
      </section>
    </div>
  );
}

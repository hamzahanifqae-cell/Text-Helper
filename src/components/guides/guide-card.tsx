import Link from "next/link";
import type { Guide } from "@/lib/content/guides";
import { getTool } from "@/lib/registry/tools";

/** One guide in a list: heading, summary, reading time and the tool it goes with. */
export function GuideCard({ guide }: { guide: Guide }) {
  const tool = getTool(guide.tool);
  return (
    <Link href={`/guides/${guide.slug}`} className="guide-card">
      <h3>{guide.heading}</h3>
      <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{guide.description}</p>
      <p className="border-t border-border pt-3 text-xs font-medium text-muted-foreground">
        {guide.readMinutes} min read{tool ? ` · ${tool.title}` : ""}
      </p>
    </Link>
  );
}

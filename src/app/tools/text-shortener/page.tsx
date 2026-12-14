import { getTool } from "@/lib/registry/tools";
import { toolPageMetadata } from "@/lib/seo/metadata";
import { ToolPageLayout } from "@/components/tools/tool-page-layout";
import { ToolGuide, guideFaq } from "@/components/tools/tool-guide";
import { AIRewriteWorkspace } from "@/components/tools/ai-rewrite-workspace";

const tool = getTool("text-shortener")!;

export const metadata = toolPageMetadata(tool);

export default function Page() {
  return (
    <ToolPageLayout
      tool={tool}
      faq={guideFaq("text-shortener")}
      instructions={
        <>
          <h2>How it works</h2>
          <p>Paste text and click Generate. The AI condenses it, cutting redundancy and filler while keeping every essential point.</p>
          <h2>Compared with similar tools</h2>
          <p>
            The shortener keeps your text as prose and keeps every essential point. If you want a much
            shorter overview, a bullet list, or a choice of short, medium, or long, use the{" "}
            <a href="/tools/text-summarizer" className="text-primary underline">
              Text Summarizer
            </a>{" "}
            instead.
          </p>
          <h2>Limitations</h2>
          <ul>
            <li>There is no length setting. The tool is asked for a noticeably shorter version, not an exact word or character count.</li>
            <li>
              To check a limit, paste the result into the{" "}
              <a href="/tools/word-counter" className="text-primary underline">Word Counter</a> or{" "}
              <a href="/tools/character-counter" className="text-primary underline">Character Counter</a>.
            </li>
            <li>If the source is already tight, there may not be much to cut.</li>
          </ul>
          <ToolGuide slug="text-shortener" />
        </>
      }
    >
      <AIRewriteWorkspace toolSlug={tool.slug} taskId="shorten" />
    </ToolPageLayout>
  );
}

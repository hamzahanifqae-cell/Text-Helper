import { getTool } from "@/lib/registry/tools";
import { toolPageMetadata } from "@/lib/seo/metadata";
import { ToolPageLayout } from "@/components/tools/tool-page-layout";
import { ToolGuide, guideFaq } from "@/components/tools/tool-guide";
import { AIRewriteWorkspace } from "@/components/tools/ai-rewrite-workspace";

const tool = getTool("flow-consistency-improver")!;

export const metadata = toolPageMetadata(tool);

export default function Page() {
  return (
    <ToolPageLayout
      tool={tool}
      faq={guideFaq("flow-consistency-improver")}
      instructions={
        <>
          <h2>How it works</h2>
          <p>Paste multi-sentence or multi-paragraph text and click Generate. The AI smooths transitions and keeps verb tense, point of view, and terminology consistent throughout, without changing the content or order of ideas.</p>
          <h2>When to use it</h2>
          <p>
            Use it on a draft that was written in several sittings and reads unevenly: the tense shifts, the
            point of view changes, or one concept goes by two names.
          </p>
          <h2>Limitations</h2>
          <ul>
            <li>Works best on at least a few sentences - there isn&apos;t much &quot;flow&quot; to fix in a single short sentence.</li>
            <li>
              It keeps the order of your ideas, so it will not move paragraphs around. To reorganize a draft,
              start with the{" "}
              <a href="/tools/outline-generator" className="text-primary underline">
                Outline Generator
              </a>
              .
            </li>
            <li>
              It is not a spelling or punctuation check. Use the{" "}
              <a href="/tools/grammar-checker" className="text-primary underline">
                Grammar Checker
              </a>{" "}
              for that.
            </li>
          </ul>
          <ToolGuide slug="flow-consistency-improver" />
        </>
      }
    >
      <AIRewriteWorkspace toolSlug={tool.slug} taskId="flow-consistency" />
    </ToolPageLayout>
  );
}

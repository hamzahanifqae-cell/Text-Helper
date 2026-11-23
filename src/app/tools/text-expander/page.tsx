import { getTool } from "@/lib/registry/tools";
import { toolPageMetadata } from "@/lib/seo/metadata";
import { ToolPageLayout } from "@/components/tools/tool-page-layout";
import { AIRewriteWorkspace } from "@/components/tools/ai-rewrite-workspace";

const tool = getTool("text-expander")!;

export const metadata = toolPageMetadata(tool);

export default function Page() {
  return (
    <ToolPageLayout
      tool={tool}
      instructions={
        <>
          <h2>How it works</h2>
          <p>Paste short text and click Generate. The AI elaborates on the existing points with more detail and explanation - it does not invent new facts.</p>
          <h2>Compared with similar tools</h2>
          <p>
            The expander adds explanation around the points you already wrote and keeps them in place. To
            write a new opening or closing paragraph instead, use the{" "}
            <a href="/tools/introduction-generator" className="text-primary underline">
              Introduction Generator
            </a>{" "}
            or the{" "}
            <a href="/tools/conclusion-generator" className="text-primary underline">
              Conclusion Generator
            </a>
            .
          </p>
          <h2>Limitations</h2>
          <ul>
            <li>There is no target length setting. Check the result in the <a href="/tools/word-counter" className="text-primary underline">Word Counter</a> if you need a minimum.</li>
            <li>Expansion stays close to what you provided - for genuinely new supporting facts, add them yourself and re-run the tool.</li>
            <li>Very short input (a single short sentence) gives the AI little to elaborate on.</li>
          </ul>
        </>
      }
    >
      <AIRewriteWorkspace toolSlug={tool.slug} taskId="expand" />
    </ToolPageLayout>
  );
}

import { getTool } from "@/lib/registry/tools";
import { toolPageMetadata } from "@/lib/seo/metadata";
import { ToolPageLayout } from "@/components/tools/tool-page-layout";
import { ToolGuide, guideFaq } from "@/components/tools/tool-guide";
import { AIRewriteWorkspace } from "@/components/tools/ai-rewrite-workspace";

const tool = getTool("introduction-generator")!;

export const metadata = toolPageMetadata(tool);

export default function Page() {
  return (
    <ToolPageLayout
      tool={tool}
      faq={guideFaq("introduction-generator")}
      instructions={
        <>
          <h2>How it works</h2>
          <p>Paste the body content your introduction should lead into, then click Generate. The AI writes an opening paragraph grounded only in what that content actually covers.</p>
          <h2>When to use it</h2>
          <p>
            Use it once the body of an article, report, or blog post is written. It returns one opening
            paragraph, and it is told to lead into the body rather than summarize it point by point.
          </p>
          <p>
            The{" "}
            <a href="/tools/headline-generator" className="text-primary underline">Headline Generator</a> and{" "}
            <a href="/tools/conclusion-generator" className="text-primary underline">Conclusion Generator</a>{" "}
            work from the same pasted draft.
          </p>
          <h2>Limitations</h2>
          <ul>
            <li>
              There are no tone or length settings. To change the tone of the paragraph afterwards, use the{" "}
              <a href="/tools/tone-changer" className="text-primary underline">Tone Changer</a>.
            </li>
            <li>The result reflects only what&apos;s in the pasted content - it won&apos;t reference facts you haven&apos;t included.</li>
            <li>Review tone and claims before publishing, as with any AI-generated text.</li>
          </ul>
          <ToolGuide slug="introduction-generator" />
        </>
      }
    >
      <AIRewriteWorkspace toolSlug={tool.slug} taskId="introduction-generator" generateLabel="Generate introduction" />
    </ToolPageLayout>
  );
}

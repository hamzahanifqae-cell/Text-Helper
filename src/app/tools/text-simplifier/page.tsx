import { getTool } from "@/lib/registry/tools";
import { toolPageMetadata } from "@/lib/seo/metadata";
import { ToolPageLayout } from "@/components/tools/tool-page-layout";
import { ToolGuide, guideFaq } from "@/components/tools/tool-guide";
import { AIRewriteWorkspace } from "@/components/tools/ai-rewrite-workspace";

const tool = getTool("text-simplifier")!;

export const metadata = toolPageMetadata(tool);

export default function Page() {
  return (
    <ToolPageLayout
      tool={tool}
      faq={guideFaq("text-simplifier")}
      instructions={
        <>
          <h2>How it works</h2>
          <p>Paste text and click Generate. The AI rewrites it with shorter sentences and plainer words, aimed at a general reader, while keeping every point.</p>
          <h2>Compared with similar tools</h2>
          <p>
            The simplifier aims for shorter sentences and plainer words. The{" "}
            <a href="/tools/paraphrasing-tool" className="text-primary underline">
              Paraphrasing Tool
            </a>{" "}
            changes the wording without aiming for a simpler reading level. To see whether the result is
            easier to read, run the original and the result through the{" "}
            <a href="/tools/readability-checker" className="text-primary underline">
              Readability Checker
            </a>
            , which scores text in your browser.
          </p>
          <h2>Limitations</h2>
          <ul>
            <li>There is no reading-level or grade setting. Every run aims at a general reader.</li>
            <li>Technical terms that are essential to the meaning may be kept, even when simplified elsewhere.</li>
            <li>Simplifying can occasionally lose a precise nuance - review before publishing.</li>
          </ul>
          <ToolGuide slug="text-simplifier" />
        </>
      }
    >
      <AIRewriteWorkspace toolSlug={tool.slug} taskId="simplify" />
    </ToolPageLayout>
  );
}

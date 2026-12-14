import { getTool } from "@/lib/registry/tools";
import { toolPageMetadata } from "@/lib/seo/metadata";
import { ToolPageLayout } from "@/components/tools/tool-page-layout";
import { ToolGuide, guideFaq } from "@/components/tools/tool-guide";
import { AIRewriteWorkspace } from "@/components/tools/ai-rewrite-workspace";

const tool = getTool("outline-generator")!;

export const metadata = toolPageMetadata(tool);

export default function Page() {
  return (
    <ToolPageLayout
      tool={tool}
      faq={guideFaq("outline-generator")}
      instructions={
        <>
          <h2>How it works</h2>
          <p>Paste content and click Generate. The AI produces a nested bullet outline reflecting the structure and points already present in the content.</p>
          <h2>When to use it</h2>
          <p>
            Use it to turn a finished draft back into an outline so you can reorganize it, or to outline notes
            before writing.
          </p>
          <h2>Output format</h2>
          <p>
            Top-level points start with &quot;-&quot;, and sub-points are indented two spaces with &quot;-&quot;. That is a
            Markdown list, so you can paste it into the{" "}
            <a href="/tools/markdown-editor" className="text-primary underline">
              Markdown Editor
            </a>{" "}
            to preview it. To sort or number lines, use{" "}
            <a href="/tools/list-line-tools" className="text-primary underline">
              List &amp; Line Tools
            </a>
            .
          </p>
          <h2>Limitations</h2>
          <ul>
            <li>The model is asked for this format, but it is not guaranteed. Check the indentation before you rely on it.</li>
            <li>The outline only reflects points already in your text - it won&apos;t suggest content you haven&apos;t written.</li>
          </ul>
          <ToolGuide slug="outline-generator" />
        </>
      }
    >
      <AIRewriteWorkspace toolSlug={tool.slug} taskId="outline-generator" generateLabel="Generate outline" />
    </ToolPageLayout>
  );
}

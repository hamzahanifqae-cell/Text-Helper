import { getTool } from "@/lib/registry/tools";
import { toolPageMetadata } from "@/lib/seo/metadata";
import { ToolPageLayout } from "@/components/tools/tool-page-layout";
import { ToolGuide, guideFaq } from "@/components/tools/tool-guide";
import { AIRewriteWorkspace } from "@/components/tools/ai-rewrite-workspace";

const tool = getTool("inclusive-language-checker")!;

export const metadata = toolPageMetadata(tool);

export default function Page() {
  return (
    <ToolPageLayout
      tool={tool}
      faq={guideFaq("inclusive-language-checker")}
      instructions={
        <>
          <h2>How it works</h2>
          <p>Paste text and click Generate. The AI looks for unnecessarily gendered, ableist, or otherwise exclusionary language and rewrites it with inclusive alternatives, keeping the same meaning.</p>
          <h2>What you get back</h2>
          <p>
            The result is your full text with the changed wording, shown next to the original. Changed words are
            highlighted, and the rest of the text is meant to stay as it was. It does not give a separate
            list of issues or explain each change.
          </p>
          <p>Typical uses are job postings, policies, and public-facing copy.</p>
          <h2>Limitations</h2>
          <ul>
            <li>
              Add names, quoted text, or required legal terms as protected phrases. The page warns you if it
              cannot confirm that a protected phrase came through unchanged.
            </li>
            <li>Judgments about inclusive language vary by audience, region, and context - treat suggestions as a starting point, not a final ruling.</li>
            <li>This tool does not flag every possible issue, and may occasionally suggest a change that isn&apos;t needed for your audience.</li>
          </ul>
          <ToolGuide slug="inclusive-language-checker" />
        </>
      }
    >
      <AIRewriteWorkspace toolSlug={tool.slug} taskId="inclusive-language" />
    </ToolPageLayout>
  );
}

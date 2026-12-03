import { getTool } from "@/lib/registry/tools";
import { toolPageMetadata } from "@/lib/seo/metadata";
import { ToolPageLayout } from "@/components/tools/tool-page-layout";
import { AIRewriteWorkspace } from "@/components/tools/ai-rewrite-workspace";
import type { FaqItem } from "@/components/seo/faq-section";

const tool = getTool("text-expander")!;

export const metadata = toolPageMetadata(tool);

const FAQ: FaqItem[] = [
  {
    question: "What does the paragraph expander do?",
    answer:
      "It makes short text longer by explaining the points you already wrote in more detail. It uses AI and is instructed not to invent new facts, so the longer version stays about the same ideas.",
  },
  {
    question: "Is this a text expander app for typing shortcuts?",
    answer:
      "No. Apps such as TextExpander or Text Blaze turn a short abbreviation into a saved snippet while you type. This tool is a text lengthener: you paste a sentence or paragraph and it writes a longer, more detailed version.",
  },
  {
    question: "Can I choose how long the expanded text will be?",
    answer:
      "There is no length setting. The result is usually noticeably longer than the input. If you need a minimum word count, check the result in the Word Counter and run the tool again on any part that is still too short.",
  },
  {
    question: "Is the text expander free?",
    answer:
      "Yes. You can use it without an account. Each request has a character limit, and the counter under the box shows how much of it you have used.",
  },
  {
    question: "Will it add facts or sources to my essay?",
    answer:
      "No. It elaborates on what you wrote and does not add new facts or citations. If a point needs evidence, add it yourself and run the tool again.",
  },
];

export default function Page() {
  return (
    <ToolPageLayout
      tool={tool}
      heading="Paragraph Expander: Make Text Longer"
      faq={FAQ}
      instructions={
        <>
          <h2>How to use the paragraph expander</h2>
          <ol>
            <li>Paste a sentence, a paragraph, or a few bullet points.</li>
            <li>Click Generate.</li>
            <li>Read the longer version and keep the parts that fit.</li>
          </ol>
          <p>
            The AI elaborates on the existing points with more detail and explanation. It does not invent new
            facts.
          </p>

          <h2>What a sentence expander adds</h2>
          <p>A short paragraph usually grows by adding:</p>
          <ul>
            <li>
              <strong>Explanation:</strong> why a point is true or why it matters.
            </li>
            <li>
              <strong>Clearer links</strong> between ideas, such as &quot;because&quot;, &quot;as a result&quot;, and
              &quot;for example&quot;.
            </li>
            <li>
              <strong>Detail</strong> drawn from what you already wrote, spelled out instead of implied.
            </li>
          </ul>
          <p>
            For example, &quot;Remote work saves time.&quot; could become a few sentences about the commute that no
            longer happens and what that time can be used for. The tool&apos;s wording on your text will differ.
          </p>

          <h2>When a text lengthener helps</h2>
          <ul>
            <li>
              <strong>Students</strong> turning notes or a thin paragraph into a fuller draft.
            </li>
            <li>
              <strong>Writers</strong> developing an outline point into a paragraph.
            </li>
            <li>
              <strong>Sellers and marketers</strong> turning a one-line product note into a fuller description.
            </li>
          </ul>
          <p>
            Padding text with filler rarely helps. Expanding works best when each added sentence explains something
            your reader would otherwise have to guess.
          </p>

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
            . To go the other way and make text shorter, use the{" "}
            <a href="/tools/text-shortener" className="text-primary underline">
              Text Shortener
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

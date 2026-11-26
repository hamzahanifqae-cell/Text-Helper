import { getTool } from "@/lib/registry/tools";
import { toolPageMetadata } from "@/lib/seo/metadata";
import { ToolPageLayout } from "@/components/tools/tool-page-layout";
import { VoiceConverterWorkspace } from "@/components/tools/implementations/voice-converter-workspace";

const tool = getTool("active-voice-converter")!;

export const metadata = toolPageMetadata(tool);

export default function Page() {
  return (
    <ToolPageLayout
      tool={tool}
      instructions={
        <>
          <h2>How it works</h2>
          <p>
            Paste text, choose a direction under the box, and click Generate. Passive to active rewrites passive
            sentences so the actor comes first. Active to passive does the opposite. A sentence that is already in the
            chosen voice stays as it is.
          </p>
          <h2>Passive to active voice</h2>
          <p>
            From one run: &quot;The report was reviewed by the team on Monday.&quot; became &quot;The team reviewed
            the report on Monday.&quot;
          </p>
          <p>
            Already active, from one run: &quot;The team reviewed the report on Monday.&quot; stayed &quot;The team
            reviewed the report on Monday.&quot;
          </p>
          <p>
            Where the actor is unknown or the passive wording is clearly intentional, such as &quot;The window was
            broken overnight.&quot;, the instruction is to leave that sentence unchanged.
          </p>
          <h2>Active to passive voice</h2>
          <p>
            The requested result looks like this: &quot;The team reviewed the report on Monday.&quot; becomes &quot;The
            report was reviewed by the team on Monday.&quot; The tense stays the same, and the actor is kept in a
            &quot;by&quot; phrase.
          </p>
          <p>
            Only a sentence with an object can be made passive. &quot;She laughed.&quot; has no object, so it stays
            as it is.
          </p>
          <p>Another run can word the result differently. Read it before you use it.</p>
          <h2>When to use which voice</h2>
          <p>
            Active voice is usually shorter and clearer, because the reader learns who did what first. Passive voice
            fits when the actor is unknown or less important than the result, which is common in lab reports, news,
            and formal notices.
          </p>
          <p>
            If you want different wording without changing the voice, use the{" "}
            <a href="/tools/paraphrasing-tool" className="text-primary underline">
              Paraphrasing Tool
            </a>
            . For spelling and punctuation, use the{" "}
            <a href="/tools/grammar-checker" className="text-primary underline">
              Grammar Checker
            </a>
            .
          </p>
          <h2>Limitations</h2>
          <ul>
            <li>The model judges which sentences to change and is not always right. Check each sentence.</li>
            <li>Long sentences with several clauses may be split or reordered.</li>
          </ul>
        </>
      }
    >
      <VoiceConverterWorkspace />
    </ToolPageLayout>
  );
}

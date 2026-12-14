import { getTool } from "@/lib/registry/tools";
import { toolPageMetadata } from "@/lib/seo/metadata";
import { ToolPageLayout } from "@/components/tools/tool-page-layout";
import { ToolGuide, guideFaq } from "@/components/tools/tool-guide";
import { ToneChangerWorkspace } from "@/components/tools/implementations/tone-changer-workspace";

const tool = getTool("tone-changer")!;

export const metadata = toolPageMetadata(tool);

export default function Page() {
  return (
    <ToolPageLayout
      tool={tool}
      faq={guideFaq("tone-changer")}
      instructions={
        <>
          <h2>How it works</h2>
          <p>Paste text, choose a target tone, and click Generate. The AI rewrites the text in that tone while keeping the same meaning and information.</p>
          <p>
            The tones are Formal, Casual, Friendly, Confident, Empathetic, Persuasive, and Neutral. Neutral is
            selected when the page opens. One run uses one tone.
          </p>
          <h2>Compared with similar tools</h2>
          <p>
            If you only need to move between formal and informal register, such as removing contractions and
            slang, the{" "}
            <a href="/tools/formal-informal-converter" className="text-primary underline">
              Formal / Informal Converter
            </a>{" "}
            has a button for each direction.
          </p>
          <h2>Limitations</h2>
          <ul>
            <li>Tone is subjective - review the result to make sure it matches what you intended.</li>
            <li>
              Names, product terms, or quotes can be added as protected phrases. The tool asks the model to keep
              them, and the page warns you if it cannot confirm that a phrase came through unchanged.
            </li>
          </ul>
          <ToolGuide slug="tone-changer" />
        </>
      }
    >
      <ToneChangerWorkspace />
    </ToolPageLayout>
  );
}

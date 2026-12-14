import { getTool } from "@/lib/registry/tools";
import { toolPageMetadata } from "@/lib/seo/metadata";
import { ToolPageLayout } from "@/components/tools/tool-page-layout";
import { VoiceConverterWorkspace } from "@/components/tools/implementations/voice-converter-workspace";
import type { FaqItem } from "@/components/seo/faq-section";

const tool = getTool("active-voice-converter")!;

export const metadata = toolPageMetadata(tool);

// Same verb, same tense, different shape. Each row is checked by hand.
const TENSES = [
  ["Present simple", "The chef cooks the meal.", "The meal is cooked by the chef.", "am / is / are + past participle"],
  ["Present continuous", "The chef is cooking the meal.", "The meal is being cooked by the chef.", "am / is / are being + past participle"],
  ["Past simple", "The chef cooked the meal.", "The meal was cooked by the chef.", "was / were + past participle"],
  ["Past continuous", "The chef was cooking the meal.", "The meal was being cooked by the chef.", "was / were being + past participle"],
  ["Present perfect", "The chef has cooked the meal.", "The meal has been cooked by the chef.", "has / have been + past participle"],
  ["Past perfect", "The chef had cooked the meal.", "The meal had been cooked by the chef.", "had been + past participle"],
  ["Future simple", "The chef will cook the meal.", "The meal will be cooked by the chef.", "will be + past participle"],
  ["Modal verb", "The chef can cook the meal.", "The meal can be cooked by the chef.", "modal + be + past participle"],
];

// Everyday sentences people actually paste in. Checked by hand: same tense, same meaning.
const EXAMPLES = [
  ["The email was sent by Sarah this morning.", "Sarah sent the email this morning."],
  ["The decision has been made by the board.", "The board has made the decision."],
  ["Your order will be delivered by our courier tomorrow.", "Our courier will deliver your order tomorrow."],
  ["The match was won by the home team.", "The home team won the match."],
  ["The report is being reviewed by the manager.", "The manager is reviewing the report."],
  ["The song was written by two students.", "Two students wrote the song."],
  ["Mistakes were made in the first draft.", "We made mistakes in the first draft."],
  ["The results will be announced by the school on Friday.", "The school will announce the results on Friday."],
  ["The bridge had been repaired by the time we arrived.", "Workers had repaired the bridge by the time we arrived."],
  ["The homework must be finished by every student.", "Every student must finish the homework."],
];

const FAQ: FaqItem[] = [
  {
    question: "What is passive voice?",
    answer:
      "In a passive sentence, the thing that receives the action comes first and the doer comes later in a \"by\" phrase, or is left out. \"The window was broken by the ball\" is passive. \"The ball broke the window\" is active. Passive verbs use a form of \"be\" plus a past participle, such as \"was broken\" or \"has been sent\".",
  },
  {
    question: "How do I change passive voice to active voice?",
    answer:
      "Find who or what did the action, usually in the \"by\" phrase. Make that the subject, put it first, and use the main verb in the same tense. \"The cake was eaten by the children\" becomes \"The children ate the cake.\" If no doer is named, you have to supply one, for example \"Mistakes were made\" becomes \"We made mistakes.\"",
  },
  {
    question: "Can this tool convert active voice to passive voice too?",
    answer:
      "Yes. Choose Active to passive under the text box. The tense stays the same and the doer moves into a \"by\" phrase. Sentences without an object, such as \"She laughed\", cannot become passive and stay as they are.",
  },
  {
    question: "Is passive voice wrong?",
    answer:
      "No. Passive voice is correct grammar. It is a good choice when the doer is unknown, obvious, or less important than the result, as in lab reports, news, and formal notices. Active voice is usually shorter and clearer, so most style guides prefer it for everyday writing.",
  },
  {
    question: "Is the passive to active voice converter free?",
    answer:
      "Yes. You can use it without an account. Each request has a character limit, and the counter under the box shows how much of it you have used.",
  },
  {
    question: "Does the converter change the meaning of my sentences?",
    answer:
      "It is instructed to keep the meaning and the tense, and to leave sentences alone when the doer is unknown or the passive wording looks intentional. It uses AI, so it can still misjudge a sentence. Read each result before you use it.",
  },
];

export default function Page() {
  return (
    <ToolPageLayout
      tool={tool}
      heading="Passive to Active Voice Converter (and Active to Passive)"
      faq={FAQ}
      instructions={
        <>
          <h2>How to use the voice converter</h2>
          <ol>
            <li>Paste one sentence or a whole paragraph into the box.</li>
            <li>Choose a direction under the box: Passive to active, or Active to passive.</li>
            <li>Click Generate and read the result sentence by sentence.</li>
          </ol>
          <p>
            A sentence that is already in the chosen voice stays as it is, so you can paste a full paragraph and
            only the sentences that need it are rewritten.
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

          <h2>Passive to active voice examples</h2>
          <p>
            Here are ten sentences of the kind people usually paste in, from emails, essays and school
            homework, with the active version next to each. Two of them (&quot;Mistakes were made&quot; and the
            bridge) don&apos;t name who did the action, so the active version has to add someone. That&apos;s the
            part a converter can&apos;t always guess, and it&apos;s worth checking yourself.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Passive</th>
                  <th scope="col">Active</th>
                </tr>
              </thead>
              <tbody>
                {EXAMPLES.map(([passive, active]) => (
                  <tr key={passive}>
                    <td>{passive}</td>
                    <td>{active}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Read any of the rows from right to left and you have an active to passive example as well.
          </p>

          <h2>Active and passive voice in every tense</h2>
          <p>
            Changing the voice never changes the tense. Only the shape of the verb changes: passive uses a form of
            &quot;be&quot; in the same tense, plus the past participle of the main verb.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Tense</th>
                  <th scope="col">Active voice</th>
                  <th scope="col">Passive voice</th>
                  <th scope="col">Passive formula</th>
                </tr>
              </thead>
              <tbody>
                {TENSES.map(([tense, active, passive, formula]) => (
                  <tr key={tense}>
                    <th scope="row">{tense}</th>
                    <td>{active}</td>
                    <td>{passive}</td>
                    <td>{formula}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>How to spot passive voice</h2>
          <p>Look for two things together:</p>
          <ul>
            <li>
              A form of &quot;be&quot;: am, is, are, was, were, be, being, or been.
            </li>
            <li>A past participle right after it, such as written, sent, approved, or taken.</li>
          </ul>
          <p>
            A &quot;by&quot; phrase (&quot;by the manager&quot;) is a strong sign, but it is often missing:
            &quot;The invoice was paid yesterday&quot; is passive even though nobody is named. A quick test: if you can
            add &quot;by someone&quot; after the verb and the sentence still makes sense, it is passive.
          </p>
          <p>
            Not every &quot;was&quot; is passive. &quot;She was tired&quot; describes a state, and &quot;He was
            running&quot; is active past continuous.
          </p>

          <h2>When to use which voice</h2>
          <p>
            Active voice is usually shorter and clearer, because the reader learns who did what first. Passive voice
            fits when the actor is unknown or less important than the result, which is common in lab reports, news,
            and formal notices.
          </p>
          <ul>
            <li>
              <strong>Use active</strong> in emails, essays, instructions, and web copy: &quot;We shipped your
              order&quot; instead of &quot;Your order has been shipped.&quot;
            </li>
            <li>
              <strong>Use passive</strong> when the result matters most: &quot;The samples were heated to 80
              °C.&quot; The reader does not need to know who heated them.
            </li>
            <li>
              <strong>Use passive</strong> when the doer is unknown: &quot;The car was stolen last night.&quot;
            </li>
          </ul>

          <h2>Who uses a passive to active voice converter</h2>
          <ul>
            <li>
              <strong>Students</strong> whose teacher or a writing checker flagged too much passive voice in an
              essay.
            </li>
            <li>
              <strong>Professionals</strong> making reports and emails more direct.
            </li>
            <li>
              <strong>Researchers</strong> switching a methods section to passive, or a discussion section back to
              active.
            </li>
            <li>
              <strong>English learners</strong> checking how the same sentence looks in both voices.
            </li>
          </ul>
          <p>
            If you want different wording without changing the voice, use the{" "}
            <a href="/tools/paraphrasing-tool" className="text-primary underline">
              Paraphrasing Tool
            </a>
            . For spelling and punctuation, use the{" "}
            <a href="/tools/grammar-checker" className="text-primary underline">
              Grammar Checker
            </a>
            . To make the whole text more professional, try the{" "}
            <a href="/tools/formal-informal-converter" className="text-primary underline">
              Informal to Formal Converter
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

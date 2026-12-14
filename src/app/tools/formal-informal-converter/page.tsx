import { getTool } from "@/lib/registry/tools";
import { toolPageMetadata } from "@/lib/seo/metadata";
import { ToolPageLayout } from "@/components/tools/tool-page-layout";
import { FormalInformalWorkspace } from "@/components/tools/implementations/formal-informal-workspace";
import type { FaqItem } from "@/components/seo/faq-section";

const tool = getTool("formal-informal-converter")!;

export const metadata = toolPageMetadata(tool);

// Common swaps when moving from informal to formal English. Each pair is a style choice, not a strict rule.
const SWAPS = [
  ["can't, won't, it's", "cannot, will not, it is"],
  ["get", "receive, obtain"],
  ["need", "require"],
  ["ask for", "request"],
  ["find out", "discover, determine"],
  ["help", "assist"],
  ["a lot of", "many, a great deal of"],
  ["kids", "children"],
  ["Thanks", "Thank you"],
  ["Hi / Hey", "Dear [name]"],
];

const FAQ: FaqItem[] = [
  {
    question: "What does an informal to formal converter do?",
    answer:
      "It rewrites casual text in a professional register. In the Make formal direction it removes contractions and slang, replaces chatty phrases with standard wording, and keeps your meaning. It uses AI, so read the result before you send it.",
  },
  {
    question: "Can it convert formal text to informal too?",
    answer:
      "Yes. Choose Make informal under the text box. It allows contractions and conversational wording, which suits messages to friends, social posts, and friendly newsletters.",
  },
  {
    question: "Is the formalizer free?",
    answer:
      "Yes. You can use it without an account. Each request has a character limit, and the counter under the box shows how much of it you have used.",
  },
  {
    question: "Is this the same as changing the tone?",
    answer:
      "Not quite. Formal and informal is about register: contractions, slang, and sentence style. Tone is the feeling, such as friendly, confident, or apologetic. For tone, use the Tone Changer.",
  },
  {
    question: "What are examples of formal and informal language?",
    answer:
      "Informal: \"Hey, can you send me the file? Thanks!\" Formal: \"Could you please send me the file? Thank you.\" Formal English avoids contractions such as \"can't\", slang such as \"kids\", and phrasal verbs such as \"find out\" when a single word such as \"determine\" fits.",
  },
  {
    question: "Will it make my writing academic?",
    answer:
      "It makes the wording formal, which is a large part of academic style. It does not add citations, evidence, or subject terminology, so for an essay you still need to check the content and your school's rules on AI use.",
  },
];

export default function Page() {
  return (
    <ToolPageLayout
      tool={tool}
      heading="Informal to Formal Converter (and Formal to Informal)"
      faq={FAQ}
      instructions={
        <>
          <h2>How to use the converter</h2>
          <ol>
            <li>Paste an email, message, essay paragraph, or any other text.</li>
            <li>Choose a direction under the box: Make formal, or Make informal.</li>
            <li>Click Generate and read the result before you send or submit it.</li>
          </ol>
          <p>
            Make formal removes contractions and slang. Make informal allows contractions and conversational
            wording.
          </p>

          <h2>Make formal</h2>
          <p>One run of a short email:</p>
          <p>&quot;Hey, can you send me the notes? I can&apos;t make the meeting.&quot;</p>
          <p>&quot;Could you please send me the notes? I will be unable to attend the meeting.&quot;</p>
          <h2>Make informal</h2>
          <p>One run in the other direction:</p>
          <p>&quot;Please submit the report by Friday. I am unable to extend the deadline.&quot;</p>
          <p>&quot;Please get the report in by Friday—I can&apos;t push the deadline.&quot;</p>
          <p>Another run can word these differently. Read the result before you send it.</p>

          <h2>Formal vs informal language</h2>
          <p>
            Formal language is what you use with people you don&apos;t know well or in official writing: job
            applications, business emails, essays, and reports. Informal language is how you write to friends,
            family, and close colleagues.
          </p>
          <ul>
            <li>
              <strong>Formal:</strong> full forms (&quot;do not&quot;), complete sentences, precise single-word
              verbs, polite requests (&quot;Could you please…&quot;), no slang or emoji.
            </li>
            <li>
              <strong>Informal:</strong> contractions (&quot;don&apos;t&quot;), short or fragment sentences,
              phrasal verbs (&quot;sort out&quot;), direct requests, slang and exclamation marks.
            </li>
          </ul>

          <h2>Common informal to formal word swaps</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Informal</th>
                  <th scope="col">Formal</th>
                </tr>
              </thead>
              <tbody>
                {SWAPS.map(([informal, formal]) => (
                  <tr key={informal}>
                    <td>{informal}</td>
                    <td>{formal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            These are style choices, not strict rules. &quot;Get&quot; is fine in many business emails; the swap
            matters most in academic and official writing.
          </p>

          <h2>More informal to formal examples</h2>
          <ul>
            <li>
              &quot;Sorry for the late reply, been super busy.&quot; → &quot;I apologize for the delayed response.
              It has been a busy week.&quot;
            </li>
            <li>
              &quot;We need to figure out a fix ASAP.&quot; → &quot;We need to determine a solution as soon as
              possible.&quot;
            </li>
            <li>
              &quot;Lots of people think the plan won&apos;t work.&quot; → &quot;Many people believe the plan will
              not succeed.&quot;
            </li>
          </ul>
          <p>
            These show the kind of change to expect. The tool&apos;s wording on your text will differ.
          </p>

          <h2>Formal to informal examples</h2>
          <p>
            Going the other way is just as common: a message that reads like a legal letter when it&apos;s only
            going to a colleague or a friend. Informal doesn&apos;t mean sloppy. It means shorter sentences,
            everyday words and contractions.
          </p>
          <ul>
            <li>
              &quot;I would like to inform you that the meeting has been postponed.&quot; → &quot;Heads up, the
              meeting&apos;s been moved.&quot;
            </li>
            <li>
              &quot;Please do not hesitate to contact me should you require further assistance.&quot; → &quot;Let me
              know if you need anything else.&quot;
            </li>
            <li>
              &quot;We regret to inform you that the item is currently unavailable.&quot; → &quot;Sorry, that one&apos;s
              out of stock right now.&quot;
            </li>
            <li>
              &quot;I am writing to enquire about the availability of the apartment.&quot; → &quot;Hi, is the
              apartment still free?&quot;
            </li>
            <li>
              &quot;It would be greatly appreciated if you could review the attached document.&quot; → &quot;Could
              you take a look at the file I sent?&quot;
            </li>
          </ul>
          <p>
            A good test for informal writing: read it out loud. If it sounds like something you&apos;d actually
            say, you&apos;re there.
          </p>

          <h2>Who uses it</h2>
          <ul>
            <li>
              <strong>Job seekers and professionals</strong> turning a quick draft into a polished email or cover
              letter.
            </li>
            <li>
              <strong>Students</strong> making essay wording less conversational.
            </li>
            <li>
              <strong>English learners</strong> comparing how the same message sounds in both registers.
            </li>
            <li>
              <strong>Marketers</strong> going the other way, making stiff copy sound more relaxed.
            </li>
          </ul>
          <p>
            For a change that is not formal or informal, such as a friendlier or more confident tone, use the{" "}
            <a href="/tools/tone-changer" className="text-primary underline">
              Tone Changer
            </a>
            . After a formal rewrite, the{" "}
            <a href="/tools/grammar-checker" className="text-primary underline">
              Grammar Checker
            </a>{" "}
            can catch spelling and punctuation, and the{" "}
            <a href="/tools/active-voice-converter" className="text-primary underline">
              Passive to Active Voice Converter
            </a>{" "}
            can make sentences more direct.
          </p>
          <h2>Limitations</h2>
          <ul>
            <li>What counts as formal varies by industry and audience. Review the result before using it in a professional context.</li>
          </ul>
        </>
      }
    >
      <FormalInformalWorkspace />
    </ToolPageLayout>
  );
}

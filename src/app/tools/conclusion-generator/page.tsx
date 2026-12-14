import { getTool } from "@/lib/registry/tools";
import { toolPageMetadata } from "@/lib/seo/metadata";
import { ToolPageLayout } from "@/components/tools/tool-page-layout";
import { AIRewriteWorkspace } from "@/components/tools/ai-rewrite-workspace";
import type { FaqItem } from "@/components/seo/faq-section";

const tool = getTool("conclusion-generator")!;

export const metadata = toolPageMetadata(tool);

const FAQ: FaqItem[] = [
  {
    question: "What is a conclusion generator?",
    answer:
      "A conclusion generator reads the body of your essay, report, or article and writes a closing paragraph that sums up its main points. This one uses AI and is instructed to use only what is in your text, without adding new claims.",
  },
  {
    question: "Can it write a conclusion from just a topic or a title?",
    answer:
      "No. Paste the content itself. A conclusion has to restate what your piece actually says, so the tool needs the body text to work from. For a new opening paragraph, use the Introduction Generator.",
  },
  {
    question: "How long is the generated conclusion?",
    answer:
      "It writes one paragraph. There is no length setting, so a long essay gets the same single closing paragraph as a short one. If you need a specific length, edit the result and check it in the Word Counter.",
  },
  {
    question: "Is the conclusion generator free?",
    answer:
      "Yes. You can use it without an account. Each request has a character limit, and the counter under the box shows how much of it you have used.",
  },
  {
    question: "Can I use an AI-written conclusion in a school essay?",
    answer:
      "Check your school's rules first. Many schools limit or ban AI-written text in graded work. A safe use is to generate a draft, compare it with your own conclusion, and rewrite it in your own words.",
  },
  {
    question: "What makes a good conclusion?",
    answer:
      "A good conclusion restates the main point in fresh words, connects the key points instead of listing them, and ends with why it matters. It should not introduce new evidence, apologize, or repeat the introduction word for word.",
  },
];

export default function Page() {
  return (
    <ToolPageLayout
      tool={tool}
      heading="Free AI Conclusion Generator for Essays and Paragraphs"
      faq={FAQ}
      instructions={
        <>
          <h2>How to use the conclusion generator</h2>
          <ol>
            <li>Paste the body of your essay, report, article, or blog post. Include the main points, not only the title.</li>
            <li>Click Generate conclusion.</li>
            <li>Read the closing paragraph, then edit it so it sounds like the rest of your writing.</li>
          </ol>
          <p>
            The tool writes one closing paragraph from your text. It is instructed not to add claims that are not
            already there, so the conclusion can only be as specific as the content you paste.
          </p>

          <h2>Example</h2>
          <p>Input:</p>
          <p>
            The library extended its weekday hours to 8 p.m. in March. Evening visits rose, and more students
            used the quiet study rooms after class. Weekend hours stayed the same.
          </p>
          <p>A closing paragraph that only restates those points:</p>
          <p>
            Extending weekday hours to 8 p.m. brought more evening visits and more use of the quiet study rooms
            after class, while weekend hours stayed the same.
          </p>
          <p>
            This illustration shows the shape of the requested result. The paragraph produced when you click
            Generate can be worded differently, and it still needs a review.
          </p>

          <h2>How to write a strong conclusion</h2>
          <p>Whether you use the generator or write it yourself, a conclusion usually does three things:</p>
          <ol>
            <li>
              <strong>Restate the main point</strong> in new words. Don&apos;t copy your thesis sentence from the
              introduction.
            </li>
            <li>
              <strong>Pull the key points together.</strong> Show how they support the main point instead of listing
              them again one by one.
            </li>
            <li>
              <strong>End with why it matters:</strong> a consequence, a recommendation, or a question for the reader.
            </li>
          </ol>
          <p>Things to leave out of a conclusion:</p>
          <ul>
            <li>New evidence or arguments that the body never mentioned.</li>
            <li>Phrases like &quot;In conclusion&quot; at the start of every paragraph in the section.</li>
            <li>Apologies such as &quot;This is only my opinion, but…&quot;</li>
          </ul>

          <h2>Essay conclusion examples</h2>
          <p>
            Three short examples of the sort of closing paragraph teachers tend to like. Each one restates the
            argument in new words, ties the points together and ends on why it matters, without bringing in
            anything new.
          </p>
          <h3>Argumentative essay</h3>
          <p>
            <em>Topic: should homework be banned in primary school?</em>
          </p>
          <p>
            Homework at primary level costs children time they need for play, sleep and family, and the research
            on its benefits at that age is thin. That doesn&apos;t mean learning should stop at the school gate,
            but reading together or a trip to the library does more for a seven-year-old than another worksheet.
            Schools that drop formal homework aren&apos;t lowering standards; they&apos;re putting the hours where
            they actually help.
          </p>
          <h3>Research paper</h3>
          <p>
            <em>Topic: the effect of phone use on sleep in teenagers.</em>
          </p>
          <p>
            Across the three studies reviewed, teenagers who used their phones in the hour before bed fell asleep
            later and slept for less time on school nights. Screen light and late-night messaging both played a
            part, though the data can&apos;t yet separate the two. Simple steps, such as charging phones outside
            the bedroom, are cheap to try and worth testing in a larger study.
          </p>
          <h3>Narrative essay</h3>
          <p>
            <em>Topic: the first time I got lost in a new city.</em>
          </p>
          <p>
            By the time I found the right bus stop, I&apos;d walked for two hours and asked six strangers for
            directions, and every one of them had stopped to help. I&apos;d set out that morning nervous about a
            city I didn&apos;t know. I came home knowing a little more of it, and trusting the people in it a lot
            more than I expected to.
          </p>
          <p>
            If your conclusion sounds flat, read it straight after your introduction. It should feel like the
            same piece of writing has moved forward, not like the introduction copied out again.
          </p>

          <h2>Conclusions for different kinds of writing</h2>
          <ul>
            <li>
              <strong>Essay conclusion:</strong> restates the thesis and shows how the body paragraphs proved it.
              Usually one paragraph for a school essay.
            </li>
            <li>
              <strong>Report conclusion:</strong> summarizes the findings, often followed by a separate
              recommendations section.
            </li>
            <li>
              <strong>Blog post conclusion:</strong> short, sums up the takeaway, and often tells the reader what to
              do next.
            </li>
            <li>
              <strong>Concluding sentence:</strong> the last sentence of a single paragraph. It wraps up that
              paragraph&apos;s point, not the whole piece. To get one, paste just that paragraph and use the first
              sentence of the result.
            </li>
          </ul>

          <h2>Who uses it</h2>
          <ul>
            <li>
              <strong>Students</strong> who finished the body of an essay and are stuck on the ending.
            </li>
            <li>
              <strong>Bloggers and marketers</strong> who need a quick wrap-up for an article.
            </li>
            <li>
              <strong>Professionals</strong> closing a report or a long email with a clear summary.
            </li>
          </ul>
          <p>
            Need the other end of the piece? Use the{" "}
            <a href="/tools/introduction-generator" className="text-primary underline">
              Introduction Generator
            </a>
            . For a full summary instead of a closing paragraph, use the{" "}
            <a href="/tools/text-summarizer" className="text-primary underline">
              Text Summarizer
            </a>
            . To plan the body first, try the{" "}
            <a href="/tools/outline-generator" className="text-primary underline">
              Outline Generator
            </a>
            .
          </p>

          <h2>Limitations</h2>
          <ul>
            <li>The conclusion can only reflect what is in the pasted content.</li>
            <li>It writes a closing paragraph. It does not rewrite the whole piece.</li>
          </ul>
        </>
      }
    >
      <AIRewriteWorkspace
        toolSlug={tool.slug}
        taskId="conclusion-generator"
        generateLabel="Generate conclusion"
        placeholder="Paste the article, report, or essay you want to close…"
        guidance={
          <p>
            Paste the content itself, not only a topic. The tool writes one concluding paragraph from that
            text and is instructed not to add new claims.
          </p>
        }
      />
    </ToolPageLayout>
  );
}

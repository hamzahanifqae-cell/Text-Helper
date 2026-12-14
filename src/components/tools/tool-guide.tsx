import { TOOL_GUIDES } from "@/lib/content/tool-guides";

/**
 * Extra how-to content for a tool page: written guide sections that sit under the page's own
 * instructions. FAQs for the same tool are passed to ToolPageLayout via guideFaq().
 */
export function ToolGuide({ slug }: { slug: string }) {
  const guide = TOOL_GUIDES[slug];
  if (!guide) return null;
  return (
    <>
      {guide.sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p?.map((text) => <p key={text}>{text}</p>)}
          {s.ul && (
            <ul>
              {s.ul.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {s.after?.map((text) => <p key={text}>{text}</p>)}
        </section>
      ))}
    </>
  );
}

export function guideFaq(slug: string) {
  return TOOL_GUIDES[slug]?.faq ?? [];
}

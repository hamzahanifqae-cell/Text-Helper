import Link from "next/link";
import { siteConfig, adsenseConfig } from "@/lib/config/site";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact TextHelper about a tool that is not working, a suggestion for a new text tool, a privacy question, or anything else about the site.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="container-page page-reading py-10 sm:py-14 prose-tool">
      <h1 className="text-2xl font-semibold">Contact</h1>
      <p>
        {siteConfig.name} is published by {siteConfig.publisherName}. Email{" "}
        <a href={`mailto:${siteConfig.contactEmail}`} className="text-primary underline">
          {siteConfig.contactEmail}
        </a>
        . There is no contact form; email is the only contact method.
      </p>

      <h2 className="text-lg font-semibold">What to email about</h2>
      <ul>
        <li>
          <strong>A tool that gives a wrong result or does not work.</strong> Name the tool, say what you
          expected and what happened, and mention your browser and device. If a sample helps, send a short,
          made-up piece of text that shows the same problem.
        </li>
        <li>
          <strong>Privacy questions.</strong> The{" "}
          <Link href="/privacy" className="text-primary underline">
            Privacy page
          </Link>{" "}
          lists which tools stay in your browser and which send text to Groq. Drafts and local history are
          kept in your browser, so clearing this site&apos;s data in your browser removes them.
        </li>
        <li>
          <strong>Rights or content concerns.</strong> If you believe something on a {siteConfig.name} page
          infringes your rights, include the page address and describe the material and your concern.
        </li>
        <li>
          <strong>Accessibility problems, corrections, or other feedback</strong> about the site or a page.
        </li>
      </ul>

      <h2 className="text-lg font-semibold">Before you send</h2>
      <ul>
        <li>
          Don&apos;t include passwords, financial details, or other people&apos;s personal information. Don&apos;t
          paste confidential documents to describe a problem; a short, made-up sample is enough.
        </li>
        <li>
          Your email goes to the address above through your own email provider. It is not sent through
          the {siteConfig.name} tools or to Groq.
        </li>
        {adsenseConfig.enabled ? (
          <li>
            For ad personalization, use the Ad privacy choices section on the{" "}
            <Link href="/privacy" className="text-primary underline">
              Privacy page
            </Link>{" "}
            or{" "}
            <a href="https://myadcenter.google.com/" target="_blank" rel="noreferrer" className="text-primary underline">
              Google Ad Center
            </a>
            .
          </li>
        ) : null}
      </ul>
    </div>
  );
}

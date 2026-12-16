import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PageHeader from "@/components/site/page-header";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description: "The terms that apply to using the Sami Automates website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms of Service" lead="Last updated: 16 December 2026. These terms cover the use of this website. Client projects are governed by the proposal agreed for that project." />
      <div className="wrap prose-legal max-w-[820px] pb-28" style={{ marginInline: 0 }}>
        <h2>Using this website</h2>
        <p>
          You may use this website to learn about our services and to contact us. Do not misuse it: do not attempt to
          disrupt it, access areas that are not public, or submit automated or unlawful content through its forms or
          chat.
        </p>

        <h2>Information on this site</h2>
        <p>
          The content here is general information about what we build. Project examples describe work for specific
          clients; results depend on each business and are not a guarantee of the same outcome for yours. Nothing on
          this website is an offer that can be accepted without a written proposal from us.
        </p>

        <h2>The site assistant</h2>
        <p>
          The chat assistant gives automated answers and can make mistakes. Prices, timelines and scope are confirmed
          only in a proposal from us, not by the assistant.
        </p>

        <h2>Client work</h2>
        <p>
          Scope, price, timeline, ownership and support for any project are set out in the proposal you accept. If
          anything in a proposal differs from this page, the proposal applies.
        </p>

        <h2>Intellectual property</h2>
        <p>
          The text, design and code of this website belong to Sami Automates. Names and logos of other companies
          mentioned here belong to their owners and are used only to describe the tools and clients we work with.
        </p>

        <h2>Liability</h2>
        <p>
          This website is provided as it is. To the extent the law allows, we are not liable for losses that result from
          relying on its content or from the site being unavailable.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms can be sent through the <Link href="/contact">contact page</Link>.
        </p>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import FinalCTASection from "@/components/sections/cta-final";
import PageHeader from "@/components/site/page-header";
import VoiceChecklist from "@/components/site/voice-checklist";
import { pageMetadata } from "@/lib/seo";
import { checklistPath, checklistTitle, voiceTestCount } from "@/lib/voice-checklist";

/** Offered in return for an email address under voice agent articles, so it is kept out of search results and the sitemap. */
export const metadata: Metadata = {
  ...pageMetadata({
    title: checklistTitle,
    description: `${voiceTestCount} calls and checks to run before an AI voice agent answers your customers.`,
    path: checklistPath,
  }),
  robots: { index: false, follow: true },
};

export default function VoiceAgentChecklistPage() {
  return (
    <div className="checklist-page">
      <PageHeader
        title={`${checklistTitle}.`}
        lead={`${voiceTestCount} calls and checks to run before an AI agent answers your customers. Tick a test only when the agent passes it twice in a row.`}
      />
      <div className="paper py-14 md:py-20">
        <div className="wrap">
          <div className="max-w-[860px]">
            <VoiceChecklist />
            <p className="mt-12 text-[16px] leading-relaxed text-[#55516a]">
              This is a practical guide, not legal advice. Your ticks are saved only in this browser.
            </p>
          </div>
        </div>
      </div>
      <div className="print:hidden">
        <FinalCTASection
          title="Want an agent built to pass this?"
          body="Book a free 15-minute call. Tell us how your calls are handled today and we will say plainly whether an agent would help."
        />
      </div>
    </div>
  );
}

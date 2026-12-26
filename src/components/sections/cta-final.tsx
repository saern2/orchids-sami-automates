import { BookCallLink } from "@/components/site/pill-link";
import { startingPrice } from "@/lib/marketing";

export default function FinalCTASection({
  title = "Let's find the first thing worth automating.",
  body = "Book a free 15-minute call. Tell us how leads, calls and repetitive work are handled today, and we will tell you what we would build, what it would cost and when it would be live.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-line">
      <div aria-hidden="true" className="pointer-events-none absolute bottom-[-360px] left-1/2 h-[620px] w-[1000px] -translate-x-1/2 rounded-full bg-brand-purple/25 blur-[170px]" />
      <div className="wrap band relative text-center">
        <h2 className="t-hero mx-auto max-w-[16ch] text-white">{title}</h2>
        <p className="t-lead mx-auto mt-8 max-w-[56ch]">{body}</p>
        <div className="mt-11 flex justify-center">
          <BookCallLink size="lg">Book a free call</BookCallLink>
        </div>
        <p className="mt-6 text-[15px] text-dim-text">No obligation. Projects start from {startingPrice}, with a fixed price agreed before any work starts.</p>
      </div>
    </section>
  );
}

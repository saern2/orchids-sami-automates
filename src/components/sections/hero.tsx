import { Check } from "lucide-react";
import type { FiverrSetting } from "@/lib/types";
import { baseStats, type Stat } from "@/lib/marketing";
import { BookCallLink, PillLink } from "@/components/site/pill-link";
import HeroDemo from "./hero-demo";
import StatsBar from "./stats-bar";

/** Review figures come from site settings; the platform they were collected on is not shown. */
export function buildStats(reviews: FiverrSetting | null): Stat[] {
  const stats = [...baseStats];
  if (reviews) {
    stats.splice(2, 0, { value: `${reviews.rating}/5`, label: `average across ${reviews.reviews} client reviews` });
  }
  return stats;
}

const outcomes = [
  "Voice and chat agents that answer and book, day or night",
  "Lead lists, research and outreach running in the background",
  "Workflows that move data between your tools for you",
];

export default function HeroSection({ reviews }: { reviews: FiverrSetting | null }) {
  return (
    <section className="relative overflow-hidden pt-[124px] md:pt-[160px]">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-260px] h-[720px] w-[1100px] -translate-x-1/2 rounded-full bg-brand-purple/20 blur-[180px]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[-200px] top-[420px] h-[520px] w-[520px] rounded-full bg-brand-blue/10 blur-[170px]" />

      <div className="wrap relative">
        <h1 className="hero-rise t-hero mx-auto max-w-[17ch] text-center text-white">
          AI systems that capture every lead and cut the manual work.
        </h1>

        <p className="hero-rise t-lead mx-auto mt-7 max-w-[58ch] text-center md:mt-9" style={{ animationDelay: "0.08s" }}>
          We build AI voice agents, chatbots and n8n automations that answer every enquiry, follow up every lead and
          take repetitive work off your team. Fixed price, agreed before any work starts.
        </p>

        <div className="hero-rise flex flex-col items-center justify-center gap-4 pt-9 sm:flex-row md:pt-11" style={{ animationDelay: "0.14s" }}>
          <BookCallLink size="lg" />
          <PillLink href="/projects" variant="ghost" size="lg">
            See our work
          </PillLink>
        </div>

        <p className="hero-rise mt-5 text-center text-[15px] text-dim-text" style={{ animationDelay: "0.18s" }}>
          Free 15-minute call{reviews ? `. Rated ${reviews.rating}/5 across ${reviews.reviews} client reviews` : ""}.
        </p>

        <div className="hero-rise panel grid-bg relative mx-auto mt-12 grid max-w-[1180px] grid-cols-1 items-center gap-10 overflow-hidden p-6 sm:p-10 md:mt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:p-16" style={{ animationDelay: "0.24s" }}>
          <div className="min-w-0">
            <p className="chip">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-glow" aria-hidden="true" />
              For growing businesses
            </p>
            <p className="mt-6 text-[clamp(1.7rem,3.4vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.04em] text-white">
              AI agents and automated workflows{" "}
              <span className="text-white/45">inside the way your business already runs.</span>
            </p>
            <ul className="mt-8 grid gap-3.5">
              {outcomes.map((line) => (
                <li key={line} className="flex items-start gap-3 text-[17px] text-white/85">
                  <span className="mt-[3px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-purple/25 text-brand-glow" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="w-full min-w-0">
            <HeroDemo />
          </div>
        </div>

        <div className="hero-rise mt-12 pb-12 md:mt-16 md:pb-16" style={{ animationDelay: "0.3s" }}>
          <StatsBar stats={buildStats(reviews)} />
        </div>
      </div>
    </section>
  );
}

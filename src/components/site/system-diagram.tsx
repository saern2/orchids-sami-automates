import { ArrowRight, Check, Phone } from "lucide-react";
import type { ProjectVisual } from "@/lib/project-visuals";

/**
 * Large version of the card diagram for the top of a project page: the three
 * stages of the system and an example of what it produces. Real text, so it
 * stays readable on a phone and to search engines and screen readers.
 */
export default function SystemDiagram({ visual }: { visual: ProjectVisual }) {
  const isCall = visual.scene === "call";
  return (
    <figure className="panel grid-bg relative overflow-hidden p-6 sm:p-10 lg:p-14">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-[420px] w-[420px] rounded-full bg-brand-purple/25 blur-[120px]" />
      <figcaption className="relative text-[15px] text-dim-text">How the system works</figcaption>

      <ol className="relative mt-6 flex flex-col gap-3 md:flex-row md:items-center md:gap-0">
        {visual.flow.map((stage, i) => (
          <li key={stage} className="flex flex-col items-center gap-3 md:flex-1 md:flex-row md:gap-0">
            <span
              className={`w-full rounded-2xl border px-5 py-5 text-center text-[19px] font-medium tracking-[-0.02em] md:py-7 md:text-[21px] ${
                i === 1 ? "border-brand-purple/60 bg-brand-purple/20 text-white" : "border-white/10 bg-[#0a0a12]/85 text-white/85"
              }`}
            >
              {stage}
            </span>
            {i < visual.flow.length - 1 && <ArrowRight aria-hidden="true" size={20} className="shrink-0 rotate-90 text-white/40 md:mx-4 md:rotate-0" />}
          </li>
        ))}
      </ol>

      <div className="relative mt-8 border-t border-line pt-8">
        <p className="text-[15px] text-dim-text">{isCall ? "Example exchange" : "What happens on each run"}</p>
        <ul className={`mt-4 grid gap-3 ${isCall ? "" : "md:grid-cols-3"}`}>
          {visual.rows.map((row, i) => (
            <li
              key={row}
              className={`flex items-center gap-3 rounded-2xl px-5 py-4 text-[17px] ${
                isCall && i > 0 ? "border border-brand-purple/40 bg-brand-purple/20 text-white sm:ml-auto sm:w-fit" : "bg-white/[0.05] text-white/90"
              } ${isCall && i === 0 ? "sm:w-fit" : ""}`}
            >
              {isCall
                ? i === 0 && <Phone aria-hidden="true" size={16} className="shrink-0 text-brand-glow" />
                : <Check aria-hidden="true" size={16} strokeWidth={3} className="shrink-0 text-emerald-300" />}
              {row}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

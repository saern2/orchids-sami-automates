import { ArrowUpRight, Phone, Check } from "lucide-react";
import type { Project } from "@/lib/types";
import { visualFor } from "@/lib/project-visuals";

/**
 * Coded thumbnail for a project card: a small diagram of what the system does,
 * drawn from the project's own data. No image file to upload or keep in sync.
 * Decorative: the card's heading and text carry the meaning.
 */
export default function ProjectThumb({ project }: { project: Project }) {
  const v = visualFor(project);

  return (
    <div aria-hidden="true" className="panel grid-bg relative flex aspect-[16/11] flex-col overflow-hidden p-4 transition-colors duration-300 group-hover:border-white/25 sm:p-5">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand-purple/25 blur-[90px]" />

      <div className="relative flex items-start justify-between gap-3">
        <span className="chip !text-[11px]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {project.category}
        </span>
        <span className="flex items-center gap-1.5 rounded-full bg-white py-1 pl-3 pr-1 text-[#14101f]">
          <strong className="text-[14px] font-semibold tracking-[-0.02em]">{v.result[0]}</strong>
          <span className="text-[10.5px] text-[#14101f]/70">{v.result[1]}</span>
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[#14101f] text-white">
            <ArrowUpRight size={12} />
          </span>
        </span>
      </div>

      <div className="relative my-auto rounded-2xl border border-white/[0.08] bg-[#0a0a12]/85 p-3 sm:p-4">
        {/* Three stages */}
        <div className="flex items-center">
          {v.flow.map((stage, i) => (
            <div key={stage} className="flex min-w-0 flex-1 items-center">
              <span
                className={`min-w-0 flex-1 truncate rounded-lg border px-2 py-1.5 text-center text-[10.5px] font-medium ${
                  i === 1 ? "border-brand-purple/60 bg-brand-purple/20 text-white" : "border-white/10 bg-white/[0.04] text-white/75"
                }`}
              >
                {stage}
              </span>
              {i < 2 && <span className="h-px w-3 shrink-0 bg-white/25 sm:w-5" />}
            </div>
          ))}
        </div>

        {/* What it produces */}
        <div className="mt-3 grid gap-1.5">
          {v.scene === "call"
            ? v.rows.slice(0, 2).map((row, i) => (
                <div
                  key={row}
                  className={`flex max-w-[92%] items-center gap-2 rounded-xl px-2.5 py-1.5 text-[10.5px] ${
                    i === 0 ? "bg-white/[0.06] text-white/80" : "ml-auto border border-brand-purple/40 bg-brand-purple/20 text-white"
                  }`}
                >
                  {i === 0 && <Phone size={10} className="shrink-0 text-brand-glow" />}
                  <span className="truncate">{row}</span>
                </div>
              ))
            : v.rows.slice(0, 3).map((row) => (
                <div key={row} className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2.5 py-1.5 text-[10.5px] text-white/80">
                  <span className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full bg-emerald-400/20 text-emerald-300">
                    <Check size={9} strokeWidth={3} />
                  </span>
                  <span className="truncate">{row}</span>
                </div>
              ))}
        </div>
      </div>

      <div className="relative flex items-end justify-between gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-black/40 text-white transition-colors duration-300 group-hover:border-brand-purple group-hover:bg-brand-purple sm:h-12 sm:w-12">
          <ArrowUpRight size={20} />
        </span>
        <span className="flex min-w-0 flex-wrap justify-end gap-1.5">
          {project.stack.slice(0, 3).map((tool) => (
            <span key={tool} className="chip !px-2.5 !py-1 !text-[10.5px]">
              {tool}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

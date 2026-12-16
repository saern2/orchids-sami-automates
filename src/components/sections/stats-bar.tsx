import type { Stat } from "@/lib/marketing";

/** A row of proof figures separated by hairlines. Renders whatever it is given, two-up on phones. */
export default function StatsBar({ stats }: { stats: Stat[] }) {
  if (stats.length === 0) return null;
  const cols = stats.length >= 4 ? "lg:grid-cols-4" : stats.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <dl aria-label="Sami Automates in numbers" className={`grid grid-cols-2 border-t border-line ${cols}`}>
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={`flex flex-col-reverse justify-end gap-1 border-b border-line px-5 py-7 md:px-7 md:py-9 lg:border-b-0 ${
            i % 2 === 1 ? "border-l" : ""
          } ${i > 0 ? "lg:border-l" : "lg:border-l-0"}`}
        >
          <dt className="text-[15px] leading-snug text-dim-text">{stat.label}</dt>
          <dd className="text-[clamp(2rem,4vw,3.25rem)] font-medium leading-none tracking-[-0.04em] text-white">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}

import { worksWith } from "@/lib/marketing";

/** Scrolling strip of named clients and the tools systems are built on. Pauses for reduced motion. */
export default function WorksWith() {
  return (
    <section aria-label="Clients and tools Sami Automates works with" className="border-y border-line bg-raised">
      <div className="wrap flex flex-col gap-5 py-8 md:flex-row md:items-center md:gap-14 md:py-10">
        <p className="shrink-0 text-[13px] tracking-[0.02em] text-dim-text">Clients and tools we work with</p>
        <div className="marquee-mask min-w-0 flex-1 overflow-hidden">
          <div className="flex w-max animate-marquee">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                {worksWith.map((name) => (
                  <li key={name} className="px-7 text-[19px] font-medium tracking-[-0.02em] text-white/75 md:px-10">
                    {name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

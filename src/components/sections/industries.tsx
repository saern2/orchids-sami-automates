import Link from "next/link";
import { industries } from "@/lib/marketing";

export default function IndustriesSection() {
  return (
    <section className="band">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <h2 className="t-h2 text-white">Who we build for.</h2>
          <p className="t-lead mt-6 max-w-[44ch]">
            Businesses where revenue starts with a lead, a call or a booking, and where slow replies or manual admin
            get in the way of growth.
          </p>
          <Link href="/industries" className="link-underline mt-8 inline-block text-[17px] text-white">
            See how it works in your industry
          </Link>
        </div>
        <ul className="grid grid-cols-1 border-t border-line sm:grid-cols-2">
          {industries.map((industry, i) => (
            <li key={industry.slug} className={`border-b border-line ${i % 2 === 1 ? "sm:border-l" : ""}`}>
              <Link href={`/industries#${industry.slug}`} className="block px-1 py-6 text-[clamp(1.25rem,2vw,1.6rem)] tracking-[-0.03em] text-white/85 transition-colors hover:text-white sm:px-8">
                {industry.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

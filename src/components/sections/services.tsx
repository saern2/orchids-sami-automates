import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/marketing";
import { PillLink } from "@/components/site/pill-link";
import { servicePath } from "@/lib/seo";

/** Six services in one ruled grid. Each cell links to that service's page. */
export default function Services() {
  return (
    <section id="services" className="band">
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[720px]">
            <h2 className="t-h2 text-white">What we build.</h2>
            <p className="t-lead mt-6">
              Six kinds of system, each one connected to the tools you already use and quoted at a fixed price.
            </p>
          </div>
          <PillLink href="/services" variant="ghost" className="self-start lg:self-auto">
            All services
          </PillLink>
        </div>

        <ul className="mt-14 grid grid-cols-1 border-l border-t border-line md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.slug} className="border-b border-r border-line">
              <Link href={servicePath(service.slug)} className="group flex h-full flex-col p-8 transition-colors hover:bg-white/[0.03] md:p-10">
                <span className="flex items-start justify-between gap-4">
                  <h3 className="t-h3 text-white">{service.title}</h3>
                  <ArrowUpRight size={22} aria-hidden="true" className="mt-1 shrink-0 text-white/35 transition-colors group-hover:text-brand-glow" />
                </span>
                <span className="t-body mt-4 block">{service.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

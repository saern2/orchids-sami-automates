import Image from "next/image";
import Link from "next/link";
import type { ContactSetting } from "@/lib/types";
import { services } from "@/lib/marketing";
import { bookingUrl, socialLinks } from "@/lib/site";
import { BookCallLink } from "@/components/site/pill-link";
import { servicePath } from "@/lib/seo";

const company = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/projects" },
  { label: "Industries", href: "/industries" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-5 text-[15px] font-normal tracking-normal text-white/50">{title}</h2>
      <ul className="grid gap-1">{children}</ul>
    </nav>
  );
}

const linkClass = "inline-block py-1 text-[17px] text-white/85 transition-colors hover:text-white";

export default function Footer({ contact, showBlog = false }: { contact: ContactSetting | null; showBlog?: boolean }) {
  const companyLinks = showBlog ? [...company.slice(0, 3), { label: "Blog", href: "/blog" }, ...company.slice(3)] : company;
  const connect = [
    { label: "LinkedIn", href: contact?.linkedin ?? socialLinks.linkedin },
    { label: "X", href: contact?.x ?? socialLinks.x },
    { label: "WhatsApp", href: contact?.whatsapp ?? socialLinks.whatsapp },
  ];

  return (
    <footer className="border-t border-line bg-ink">
      <div className="wrap pb-10 pt-20 md:pt-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-10">
          <div className="max-w-[340px]">
            <p className="text-[15px] text-white/50">Work with us</p>
            <p className="mt-4 text-[26px] leading-[1.15] tracking-[-0.03em] text-white">
              Start with a free 15-minute call about what you want automated.
            </p>
            <div className="mt-7">
              <BookCallLink />
            </div>
          </div>

          <Column title="Services">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={servicePath(s.slug)} className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Company">
            {companyLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Connect">
            {contact?.email && (
              <li>
                <a href={`mailto:${contact.email}`} className={`${linkClass} break-all`}>
                  {contact.email}
                </a>
              </li>
            )}
            <li>
              <a href={bookingUrl} className={linkClass} {...(bookingUrl.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                Book a call
              </a>
            </li>
            {connect.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </Column>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <Link href="/" aria-label="Sami Automates home">
            <Image src="/logo.png" alt="Sami Automates" width={792} height={285} sizes="140px" className="h-12 w-auto" />
          </Link>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[15px] text-dim-text">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
            <span>© {new Date().getFullYear()} Sami Automates. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

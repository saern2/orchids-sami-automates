"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BookCallLink } from "@/components/site/pill-link";

const baseLinks = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/projects" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
];

export default function Navbar({ showBlog = false }: { showBlog?: boolean }) {
  const navLinks = showBlog ? [...baseLinks, { label: "Blog", href: "/blog" }] : baseLinks;
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu on navigation and lock the page behind it while open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-[100] border-b border-white/[0.06] bg-ink/80 backdrop-blur-xl">
      <div className="wrap flex h-[72px] items-center justify-between gap-6 md:h-[84px]">
        <Link href="/" aria-label="Sami Automates home" className="flex shrink-0 items-center">
          <Image src="/logo.png" alt="Sami Automates" width={792} height={285} priority sizes="140px" className="h-10 w-auto md:h-12" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`text-[17px] tracking-[0.01em] transition-colors hover:text-white ${active ? "text-white" : "text-white/70"}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <BookCallLink size="sm" className="max-[359px]:!hidden max-sm:h-11 max-sm:!px-4 max-sm:[&_.pill-disc]:!hidden" />
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto bg-ink md:h-[calc(100dvh-84px)] lg:hidden">
          <nav aria-label="Mobile" className="wrap flex flex-col pb-16 pt-6">
            {[...navLinks, { label: "Contact", href: "/contact" }].map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="border-b border-white/[0.08] py-5 text-[28px] tracking-[-0.03em] text-white">
                {link.label}
              </Link>
            ))}
            <div className="mt-10">
              <BookCallLink size="lg" />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

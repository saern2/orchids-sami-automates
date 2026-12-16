import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** Top of every inner page: optional back link, one H1, one supporting paragraph. */
export default function PageHeader({
  title,
  lead,
  back,
  children,
}: {
  title: string;
  lead?: string;
  back?: { href: string; label: string };
  children?: React.ReactNode;
}) {
  return (
    <header className="wrap pt-[150px] pb-14 md:pt-[190px] md:pb-20">
      {back && (
        <Link href={back.href} className="mb-8 inline-flex items-center gap-2 text-[15px] text-dim-text transition-colors hover:text-white">
          <ArrowLeft size={16} aria-hidden="true" /> {back.label}
        </Link>
      )}
      <h1 className="t-hero max-w-[18ch] text-white">{title}</h1>
      {lead && <p className="t-lead mt-7 max-w-[62ch]">{lead}</p>}
      {children && <div className="mt-10">{children}</div>}
    </header>
  );
}

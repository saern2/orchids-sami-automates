import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { bookingUrl } from "@/lib/site";

type PillProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
};

/** The site's call-to-action shape: a pill with an arrow disc. External links open in a new tab. */
export function PillLink({ href, children, variant = "primary", size = "md", className = "" }: PillProps) {
  const classes = `pill pill-${variant} ${size === "md" ? "" : `pill-${size}`} ${className}`.trim();
  const inner = (
    <>
      <span>{children}</span>
      <span className="pill-disc" aria-hidden="true">
        <ArrowRight size={size === "lg" ? 22 : size === "sm" ? 16 : 18} strokeWidth={2} />
      </span>
    </>
  );

  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}

/** Primary conversion action. Goes to the booking link when one is configured, otherwise the contact page. */
export function BookCallLink({
  children = "Book a free call",
  ...rest
}: Omit<PillProps, "href" | "children"> & { children?: React.ReactNode }) {
  return (
    <PillLink href={bookingUrl} {...rest}>
      {children}
    </PillLink>
  );
}

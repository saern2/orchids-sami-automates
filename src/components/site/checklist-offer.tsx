"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { track } from "@/lib/analytics";
import { checklistPath, checklistTitle } from "@/lib/voice-checklist";

/**
 * Email box under voice agent articles. The address goes through /api/contact,
 * the same route as the contact form. The checklist opens on the site, so
 * nothing depends on an email being delivered.
 */
export default function ChecklistOffer({ source, count }: { source: string; count: number }) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Checklist reader",
          email,
          message: `Checklist request: "${checklistTitle}", from ${source}. The checklist has already been shown on the site.`,
          website,
        }),
      });
      if (response.status === 400) {
        setStatus("error");
        return;
      }
      // A delivery problem on our side is logged by the API and is no reason to withhold the checklist.
      if (response.ok) track("checklist_request", { page_path: source });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="post-offer mt-12 sm:p-9" aria-labelledby="checklist-offer">
      {status === "done" ? (
        <div role="status">
          <h2 id="checklist-offer" className="text-[26px] leading-tight text-white">Your checklist is ready.</h2>
          <p className="mt-3 text-[16.5px] leading-relaxed text-white/75">Tick the tests as you go, or print it for your team.</p>
          <Link href={checklistPath} className="pill pill-primary mt-6">
            <span>Open the checklist</span>
            <span className="pill-disc" aria-hidden="true">
              <ArrowRight size={18} />
            </span>
          </Link>
        </div>
      ) : (
        <>
          <h2 id="checklist-offer" className="text-[26px] leading-tight text-white">Free: the {checklistTitle.toLowerCase()}</h2>
          <p className="mt-3 max-w-[54ch] text-[16.5px] leading-relaxed text-white/75">
            {count} calls and checks to run before an AI agent answers your customers, each with what a good agent should do.
          </p>
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor="checklist-website">Website</label>
              <input id="checklist-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </div>
            <label htmlFor="checklist-email" className="sr-only">
              Work email
            </label>
            <input
              id="checklist-email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-describedby="checklist-note"
              className="min-w-0 grow rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-[17px] text-white outline-none placeholder:text-white/60 focus:border-white"
            />
            <button type="submit" disabled={status === "loading"} className="pill pill-primary justify-between disabled:opacity-70">
              <span>{status === "loading" ? "Opening" : "Get the checklist"}</span>
              <span className="pill-disc" aria-hidden="true">
                {status === "loading" ? <Loader2 size={18} className="animate-spin" /> : <ArrowRight size={18} />}
              </span>
            </button>
          </form>
          {status === "error" && (
            <p role="alert" className="mt-3 text-[15px] text-[#ffd0d0]">
              That did not go through. Check the email address and try again.
            </p>
          )}
          <p id="checklist-note" className="mt-4 text-[14.5px] text-white/65">
            Opens straight away. We may email you about your voice agent. No newsletter.{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              Privacy
            </Link>
          </p>
        </>
      )}
    </section>
  );
}

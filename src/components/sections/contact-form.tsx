"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { track } from "@/lib/analytics";

const fieldClass =
  "w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-[17px] text-white placeholder:text-white/30 outline-none transition-colors focus:border-brand-purple/70";
const labelClass = "mb-2 block text-[15px] text-white/75";

/** Posts to /api/contact, which validates again on the server and forwards to the n8n webhook. */
export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "", website: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus("success");
        track("contact_form_submit");
        setFormData({ name: "", email: "", phone: "", message: "", website: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="panel p-10 text-center md:p-14" role="status">
        <CheckCircle2 size={44} className="mx-auto text-brand-glow" aria-hidden="true" />
        <h2 className="t-h3 mt-6 text-white">Message sent.</h2>
        <p className="t-body mx-auto mt-3 max-w-[40ch]">
          We will reply within 24 hours with what we would build and what it would cost.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="link-underline mt-8 text-white">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="panel grid grid-cols-1 gap-6 p-6 sm:p-10 md:grid-cols-2" noValidate={false}>
      {/* Honeypot: hidden from people, filled by bots, dropped by the API */}
      <div className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" value={formData.website} onChange={handleChange} />
      </div>

      <div>
        <label className={labelClass} htmlFor="name">Your name</label>
        <input type="text" id="name" name="name" required minLength={2} maxLength={100} autoComplete="name" value={formData.name} onChange={handleChange} className={fieldClass} />
      </div>
      <div>
        <label className={labelClass} htmlFor="email">Work email</label>
        <input type="email" id="email" name="email" required maxLength={254} autoComplete="email" placeholder="you@company.com" value={formData.email} onChange={handleChange} className={fieldClass} />
      </div>
      <div className="md:col-span-2">
        <label className={labelClass} htmlFor="phone">Phone <span className="text-white/40">(optional)</span></label>
        <input type="tel" id="phone" name="phone" maxLength={30} autoComplete="tel" value={formData.phone} onChange={handleChange} className={fieldClass} />
      </div>
      <div className="md:col-span-2">
        <label className={labelClass} htmlFor="message">What do you want automated?</label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          placeholder="Leads, calls, bookings, reports. Tell us what takes too long today."
          value={formData.message}
          onChange={handleChange}
          className={`${fieldClass} resize-none`}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-[15px] text-red-300 md:col-span-2">
          The message was not sent. Check the fields and try again, or email us directly.
        </p>
      )}

      <div className="md:col-span-2">
        <button type="submit" disabled={status === "loading"} className="pill pill-primary pill-lg disabled:opacity-70">
          <span>{status === "loading" ? "Sending" : "Send message"}</span>
          <span className="pill-disc" aria-hidden="true">
            {status === "loading" ? <Loader2 size={22} className="animate-spin" /> : <ArrowRight size={22} />}
          </span>
        </button>
        <p className="mt-4 text-[15px] text-dim-text">We reply within 24 hours. Your details are used only to answer you.</p>
      </div>
    </form>
  );
}

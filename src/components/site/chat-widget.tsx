"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp, MessageCircle, X } from "lucide-react";
import { track } from "@/lib/analytics";

type Action = "book" | "contact" | "services" | "work";
interface Message {
  from: "assistant" | "visitor";
  text: string;
  action?: Action | null;
}

const starters = ["What do you build?", "What does it cost?", "How long does it take?", "What can you automate?"];

const welcome: Message = {
  from: "assistant",
  text: "Hi, I am the Sami Automates assistant. Ask me about AI agents, chatbots, automation, pricing or timelines.",
};

/**
 * Floating site assistant. Replies are rendered as plain text only (React
 * escapes them), and follow-up buttons come from the fixed list below, so
 * nothing a webhook returns can inject markup or links into the page.
 */
export default function ChatWidget({ bookingUrl, bookingIsExternal }: { bookingUrl: string; bookingIsExternal: boolean }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const sessionId = useRef<string>("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const actions: Record<Action, { label: string; href: string; external: boolean }> = {
    book: { label: "Book a free 15-minute call", href: bookingUrl, external: bookingIsExternal },
    contact: { label: "Send us a message", href: "/contact", external: false },
    services: { label: "See all services", href: "/services", external: false },
    work: { label: "See our work", href: "/projects", external: false },
  };

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, busy, open]);

  async function send(text: string) {
    const message = text.trim().slice(0, 500);
    if (!message || busy) return;
    if (!sessionId.current) sessionId.current = crypto.randomUUID();

    setMessages((prev) => [...prev, { from: "visitor", text: message }]);
    setDraft("");
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, sessionId: sessionId.current }),
      });
      const data: { ok?: boolean; reply?: string; action?: Action | null; error?: string } = await response.json();
      if (response.ok && data.ok && typeof data.reply === "string") {
        const action = data.action && data.action in actions ? data.action : null;
        setMessages((prev) => [...prev, { from: "assistant", text: data.reply as string, action }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { from: "assistant", text: data.error ?? "That message did not go through. Try again, or book a call instead.", action: "book" },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { from: "assistant", text: "The connection dropped before I could answer. Try again, or book a call instead.", action: "book" },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {open && (
        <section
          id={panelId}
          role="dialog"
          aria-label="Sami Automates assistant"
          className="print:hidden fixed inset-x-3 bottom-[88px] z-[120] flex max-h-[min(620px,calc(100dvh-110px))] flex-col overflow-hidden rounded-[24px] border border-white/15 bg-[#0c0c14] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] sm:inset-x-auto sm:right-6 sm:w-[390px]"
        >
          <header className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
            <div>
              <p className="text-[16px] font-medium text-white">Sami Automates assistant</p>
              <p className="text-[13px] text-dim-text">Automated answers. For anything specific, book a call.</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-white hover:bg-white/10">
              <X size={16} />
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-5 py-5" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={m.from === "visitor" ? "flex justify-end" : ""}>
                <div className={`max-w-[88%] ${m.from === "visitor" ? "" : "space-y-2"}`}>
                  <p
                    className={`whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-[15px] leading-[1.5] ${
                      m.from === "visitor" ? "rounded-br-md bg-brand-purple text-white" : "rounded-bl-md bg-white/[0.07] text-white/90"
                    }`}
                  >
                    {m.text}
                  </p>
                  {m.action &&
                    (actions[m.action].external ? (
                      <a href={actions[m.action].href} target="_blank" rel="noopener noreferrer" className="chip !text-[13px] hover:border-white/30">
                        {actions[m.action].label}
                      </a>
                    ) : (
                      <Link href={actions[m.action].href} className="chip !text-[13px] hover:border-white/30">
                        {actions[m.action].label}
                      </Link>
                    ))}
                </div>
              </div>
            ))}
            {busy && <p className="text-[14px] text-dim-text">Typing…</p>}
          </div>

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 px-5 pb-3">
              {starters.map((q) => (
                <button key={q} type="button" onClick={() => send(q)} className="chip !text-[13px] hover:border-white/30">
                  {q}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
            }}
            className="flex items-center gap-2 border-t border-white/10 p-3"
          >
            <label htmlFor={`${panelId}-input`} className="sr-only">
              Your question
            </label>
            <input
              id={`${panelId}-input`}
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={500}
              autoComplete="off"
              placeholder="Type your question"
              className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 text-[15px] text-white placeholder:text-white/35 outline-none focus:border-brand-purple/70"
            />
            <button type="submit" disabled={busy || draft.trim() === ""} aria-label="Send message" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-purple text-white disabled:opacity-40">
              <ArrowUp size={18} />
            </button>
          </form>
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        onClick={() => {
          if (!open) track("chat_opened");
          setOpen(!open);
        }}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close chat with the Sami Automates assistant" : "Open chat with the Sami Automates assistant"}
        className="print:hidden fixed bottom-5 right-4 z-[120] grid h-14 w-14 place-items-center rounded-full bg-brand-purple text-white shadow-[0_18px_50px_-12px_rgba(139,92,246,0.9)] ring-1 ring-white/20 transition-transform hover:scale-105 sm:right-6"
      >
        {open ? <X size={22} /> : <MessageCircle size={24} />}
      </button>
    </>
  );
}

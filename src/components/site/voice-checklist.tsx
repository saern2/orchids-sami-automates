"use client";

import { useEffect, useState } from "react";
import { Printer } from "lucide-react";
import { voiceTestCount, voiceTests } from "@/lib/voice-checklist";

const STORAGE_KEY = "voice-agent-checklist";
const mustPass = voiceTests.flatMap((g) => g.tests).filter((t) => t.must);

/** The checklist itself. Ticks are kept in this browser only. */
export default function VoiceChecklist() {
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      const known = new Set(voiceTests.flatMap((g) => g.tests.map((t) => t.id)));
      if (Array.isArray(saved)) setDone(saved.filter((id): id is string => known.has(id)));
    } catch {
      // Storage blocked or unreadable: start empty.
    }
  }, []);

  const save = (next: string[]) => {
    setDone(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ticks still work for this visit.
    }
  };

  const left = mustPass.filter((t) => !done.includes(t.id)).length;

  return (
    <div>
      <div className="paper-card flex flex-wrap items-center justify-between gap-5">
        <div role="status">
          <p className="text-[21px] font-medium tracking-[-0.02em] text-[#15131f]">
            {done.length} of {voiceTestCount} passed
          </p>
          <p className="mt-1 text-[16px] text-[#55516a]">
            {left === 0 ? "Every must-pass test is done." : `${left} must-pass ${left === 1 ? "test" : "tests"} left before you go live.`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5 print:hidden">
          <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full bg-[#35208a] px-5 py-3 text-[16px] font-medium text-white hover:bg-[#4a2fb5]">
            <Printer size={17} aria-hidden="true" /> Print or save as PDF
          </button>
          {done.length > 0 && (
            <button type="button" onClick={() => save([])} className="text-[16px] font-medium text-[#5a28cf] underline underline-offset-4">
              Clear ticks
            </button>
          )}
        </div>
      </div>

      {voiceTests.map((group) => (
        <section key={group.title} className="mt-14">
          <h2 className="text-[clamp(1.6rem,2.8vw,2.1rem)] font-semibold leading-tight text-[#15131f]">{group.title}</h2>
          <p className="mt-2 text-[17px] text-[#55516a]">{group.intro}</p>
          <ul className="mt-6 grid gap-3">
            {group.tests.map((t) => (
              <li key={t.id} className="break-inside-avoid">
                <label className="checklist-row">
                  <input
                    type="checkbox"
                    checked={done.includes(t.id)}
                    onChange={() => save(done.includes(t.id) ? done.filter((id) => id !== t.id) : [...done, t.id])}
                  />
                  <span>
                    <span className="block text-[18px] font-medium leading-snug text-[#15131f]">{t.test}</span>
                    <span className="mt-1.5 block text-[16.5px] leading-relaxed">
                      <span className="font-medium text-[#17695a]">Pass:</span> {t.pass}
                    </span>
                    {t.must && <span className="mt-2.5 inline-block rounded-full bg-[#ffecd2] px-3 py-0.5 text-[14px] font-medium text-[#7a4300]">Must pass</span>}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

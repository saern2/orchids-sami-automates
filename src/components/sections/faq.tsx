import { Plus } from "lucide-react";
import { faqs, type Faq } from "@/lib/marketing";

/** Native <details> disclosure: works without JavaScript and is keyboard accessible by default. */
export default function FAQ({ email, items = faqs }: { email: string | null; items?: Faq[] }) {
  return (
    <section id="faq" className="band">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 className="t-h2 text-white">Questions people ask before they book.</h2>
          {email && (
            <p className="t-lead mt-7">
              Something else? Write to{" "}
              <a href={`mailto:${email}`} className="link-underline text-white">
                {email}
              </a>
              .
            </p>
          )}
        </div>

        <div className="border-t border-line">
          {items.map((item, i) => (
            <details key={item.question} className="faq-item border-b border-line" open={i === 0}>
              <summary className="flex items-center justify-between gap-6 py-7">
                <h3 className="text-[clamp(1.15rem,1.7vw,1.4rem)] font-medium tracking-[-0.025em] text-white">{item.question}</h3>
                <span aria-hidden="true" className="faq-icon grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-white transition-transform duration-200">
                  <Plus size={16} />
                </span>
              </summary>
              <p className="t-body max-w-[62ch] pb-8">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

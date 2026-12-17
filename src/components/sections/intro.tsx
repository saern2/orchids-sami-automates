import { BookCallLink } from "@/components/site/pill-link";

const points = [
  {
    title: "Built around how you already work",
    body: "Your calendar, your CRM, your opening hours and the way you speak to customers. Nothing is replaced; the system plugs into what you use today.",
  },
  {
    title: "You test it before your customers see it",
    body: "You test every agent and workflow yourself and ask for changes. It goes live when it works the way you want, not before.",
  },
  {
    title: "A fixed price, agreed up front",
    body: "You get a clear scope, a fixed price and a go-live date after the first call, before any work starts.",
  },
  {
    title: "It stays yours",
    body: "Everything is built inside your own accounts. Calls, bookings and customer details stay where they are, under your control.",
  },
];

/** The offer in plain terms, followed by the four objections people raise first. */
export default function IntroSection() {
  return (
    <section className="band band-raised">
      <div className="wrap grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="t-h2 text-white">Slow replies and manual work cost you customers.</h2>
          <p className="t-lead mt-7 max-w-[46ch]">
            Leads go cold while they wait for an answer, follow-ups depend on who has time, and your team retypes the
            same details from one tool into another. We build AI systems that respond in seconds, follow up on schedule
            and handle the repetitive work, so your people spend their time on customers.
          </p>
          <div className="mt-10">
            <BookCallLink>Tell us about your business</BookCallLink>
          </div>
        </div>

        <ul className="grid grid-cols-1 border-t border-line sm:grid-cols-2">
          {points.map((point, i) => (
            <li key={point.title} className={`border-b border-line py-8 sm:py-10 ${i % 2 === 0 ? "sm:pr-10" : "sm:border-l sm:pl-10"}`}>
              <h3 className="t-h3 text-white">{point.title}</h3>
              <p className="t-body mt-3">{point.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

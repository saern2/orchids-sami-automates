import { steps } from "@/lib/marketing";

/** A real sequence, so the steps are numbered. */
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="band band-raised">
      <div className="wrap">
        <div className="max-w-[760px]">
          <h2 className="t-h2 text-white">How a project runs.</h2>
          <p className="t-lead mt-6">Four steps. No technical work on your side, and no commitment until you have a fixed price.</p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-5 md:mt-20 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="panel flex flex-col p-8">
              <span className="text-[15px] text-brand-glow">Step {String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-h3 mt-10 text-white">{step.title}</h3>
              <p className="t-body mt-3">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import Image from "next/image";
import type { FiverrSetting } from "@/lib/types";
import { PillLink } from "@/components/site/pill-link";

export default function AboutMe({ reviews, showLink = true }: { reviews: FiverrSetting | null; showLink?: boolean }) {
  return (
    <section id="about" className="band band-raised">
      <div className="wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="panel relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden">
          <Image
            src="/sami.png"
            alt="Sami Memon, founder of Sami Automates"
            fill
            sizes="(min-width: 1024px) 460px, 90vw"
            className="object-cover"
          />
        </div>

        <div>
          <h2 className="t-h2 text-white">You work directly with the person who builds your system.</h2>
          <div className="mt-8 grid max-w-[60ch] gap-5">
            <p className="t-lead">
              Sami Automates is run by Sami Memon, a computer science graduate of Khalifa University. We build AI voice
              agents on Vapi and Retell, chatbots for websites and WhatsApp, and automations in n8n for businesses that
              want leads answered, followed up and booked without adding staff.
            </p>
            <p className="t-lead">
              Our systems run for a medical practice (Elite VCM) and a US real estate company (USA BUYS
              LAND)
              {reviews ? `, and hold a ${reviews.rating} average across ${reviews.reviews} client reviews` : ""}. There is
              no account manager in between: the person on your first call is the person who builds and supports what you
              buy.
            </p>
          </div>
          {showLink && (
            <div className="mt-10">
              <PillLink href="/about" variant="ghost">
                More about us
              </PillLink>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

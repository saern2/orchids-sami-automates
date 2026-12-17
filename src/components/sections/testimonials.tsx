import { getTestimonials } from "@/lib/content";
import type { FiverrSetting, Testimonial } from "@/lib/types";

// Server component. Renders nothing at all until at least one testimonial is published.
// The review platform is deliberately not named or linked anywhere on the public site.

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span className="flex items-center gap-0.5 text-[17px] leading-none" role="img" aria-label={`${rating} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} aria-hidden="true" className={i < full ? "text-amber-300" : "text-white/15"}>
          ★
        </span>
      ))}
    </span>
  );
}

function Card({ item }: { item: Testimonial }) {
  const attribution = [item.author, item.country].filter(Boolean).join(", ");
  return (
    <figure className="panel flex flex-col gap-7 p-8 md:p-10">
      {item.rating !== null && (
        <div className="flex items-center gap-3">
          <Stars rating={item.rating} />
          <span className="text-[15px] text-white/80">{item.rating.toFixed(1)}</span>
        </div>
      )}
      <blockquote className="text-[20px] leading-[1.45] tracking-[-0.015em] text-white/90">
        {"“"}
        {item.quote}
        {"”"}
      </blockquote>
      <figcaption className="mt-auto border-t border-line pt-5 text-[15px] text-dim-text">{attribution}</figcaption>
    </figure>
  );
}

export default async function TestimonialsSection({ reviews }: { reviews: FiverrSetting | null }) {
  const items = await getTestimonials();
  if (items.length === 0) return null;

  const cols = items.length === 1 ? "max-w-2xl mx-auto" : items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="reviews" className="band band-raised">
      <div className="wrap">
        <div className="text-center">
          {reviews && (
            <p className="chip mb-7">
              <span aria-hidden="true" className="text-amber-300">★★★★★</span>
              {reviews.rating} average across {reviews.reviews} client reviews
            </p>
          )}
          <h2 className="t-h2 text-white">What clients say.</h2>
        </div>
        <div className={`mt-14 grid grid-cols-1 gap-6 md:mt-20 ${cols}`}>
          {items.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

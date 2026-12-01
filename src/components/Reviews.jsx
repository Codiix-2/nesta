import Icon from "./Icon";
import Reveal from "./Reveal";
import { SectionHeading } from "./Section";
import { googleReviewUrl, googleReviewsUrl } from "@/lib/site";
import { getGoogleReviews } from "@/lib/reviews";

function Stars({ rating, className = "" }) {
  const full = Math.round(rating);
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-label={`${rating} / 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Icon
          key={i}
          name="star"
          size={14}
          filled
          className={i < full ? "text-gold" : "text-sand"}
        />
      ))}
    </span>
  );
}

function ReviewCard({ review, sourceLabel }) {
  return (
    <figure className="border-sand/70 flex h-full flex-col border bg-white p-6 sm:p-7">
      <Icon name="quote" size={26} filled className="text-gold/35 mb-4" />
      <blockquote className="text-charcoal flex-1 text-[0.9375rem] leading-relaxed">
        {review.text}
      </blockquote>
      <figcaption className="border-sand/60 mt-6 flex items-center justify-between gap-4 border-t pt-4">
        <div className="min-w-0">
          <p className="text-ink truncate text-sm font-bold tracking-wide">{review.author}</p>
          <p className="text-slate/70 mt-0.5 text-xs">{review.relative ?? sourceLabel}</p>
        </div>
        <Stars rating={review.rating} className="shrink-0" />
      </figcaption>
    </figure>
  );
}

/**
 * The reviews section.
 *
 * A server component: the Google call happens at render time on the server and
 * is cached, so the browser downloads markup rather than an API round-trip,
 * which also means the reviews are in the HTML for search engines to read.
 */
export default async function Reviews({ dict, limit = 6 }) {
  const data = await getGoogleReviews({ limit });
  const writeUrl = googleReviewUrl();
  const allUrl = data.mapsUri ?? googleReviewsUrl();

  return (
    <section className="section bg-bone">
      <div className="shell">
        <div className="flex flex-col items-center gap-5 text-center">
          <SectionHeading
            eyebrow={dict.reviews.eyebrow}
            title={dict.reviews.title}
            align="center"
          />
          <Reveal className="flex flex-col items-center gap-2" delay={80}>
            <Stars rating={data.rating} />
            <p className="text-slate text-sm">
              {dict.reviews.ratingLine
                .replace("{rating}", data.rating.toFixed(1).replace(".", ","))
                .replace("{count}", String(data.count))}
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.reviews.map((review, index) => (
            <Reveal as="li" key={`${review.author}-${index}`} delay={index * 60}>
              <ReviewCard review={review} sourceLabel={dict.reviews.sourceGoogle} />
            </Reveal>
          ))}
        </ul>

        {/* Leaving a review is a first-class action, not a footnote. */}
        <Reveal className="border-gold/35 mt-12 border bg-white p-7 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h3 className="font-display text-ink text-2xl sm:text-3xl">
                {dict.reviews.leaveTitle}
              </h3>
              <p className="text-slate mt-2 text-sm">{dict.reviews.leaveBody}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a href={writeUrl} target="_blank" rel="noreferrer noopener" className="btn btn-gold">
                <Icon name="star" size={15} filled />
                {dict.reviews.leaveCta}
              </a>
              <a
                href={allUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-outline"
              >
                {dict.reviews.allCta}
                <Icon name="arrowUpRight" size={14} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

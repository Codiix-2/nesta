import { notFound } from "next/navigation";
import Link from "next/link";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { christmas } from "@/content/christmas";
import { getDictionary, localePath } from "@/i18n";
import { pick, price } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({
    locale,
    pageKey: "christmas",
    path: "/christmas",
    image: christmas.image,
  });
}

/**
 * One of the two Christmas offers.
 *
 * Both are presented as a single scannable card: badge, price, the full menu,
 * the practical facts, and the booking button, in that order, so a guest can
 * decide and act without scrolling back up. The two cards are deliberately
 * identical in structure, which is what makes them comparable at a glance.
 */
function OfferCard({ offer, locale, dict }) {
  const takeout = offer.kind === "takeout";
  const href = takeout ? site.booking.cateringUrl : site.booking.directUrl;
  const ctaLabel = takeout ? dict.christmas.orderTakeout : dict.christmas.reserveLunch;

  return (
    <article id={offer.id} className="border-sand/70 flex h-full flex-col border bg-white">
      <header className="border-sand/60 border-b px-6 py-7 sm:px-9 sm:py-9">
        <div className="flex flex-wrap items-center gap-3">
          {/* The two offers are told apart by the badge, filled for the one
              at our table and outlined for the one you take home. Neither is
              black: a black chip beside a gold one read as a price sticker. */}
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[0.625rem] font-bold tracking-[0.18em] uppercase ${
              takeout ? "border-gold/60 text-gold-deep bg-cream border" : "bg-gold text-white"
            }`}
          >
            <Icon name={takeout ? "bag" : "plate"} size={13} />
            {takeout ? dict.christmas.takeoutBadge : dict.christmas.dineinBadge}
          </span>
          <p className="font-display text-gold-deep text-2xl">
            {price(offer.price, locale)}
            <span className="text-slate ml-1.5 text-xs tracking-[0.12em]">
              {dict.common.perPerson}
            </span>
          </p>
        </div>

        <h2 className="display-md text-ink mt-4">{pick(offer.title, locale)}</h2>
        <p className="text-slate mt-2 text-sm">{pick(offer.lead, locale)}</p>
      </header>

      {/* The menu */}
      <div className="flex-1 px-6 py-8 sm:px-9 sm:py-10">
        <p className="font-display text-gold-deep text-center text-lg tracking-[0.2em]">
          {offer.opener.name}
        </p>
        <div className="text-gold/55 my-6 flex justify-center gap-2" aria-hidden="true">
          <span>·</span>
          <span>·</span>
          <span>·</span>
        </div>

        <ol className="space-y-6">
          {offer.courses.map((course, index) => (
            <li key={course.name}>
              <h3 className="font-display text-ink text-center text-xl tracking-[0.1em]">
                {course.name}
              </h3>
              <p className="text-slate mx-auto mt-1.5 max-w-sm text-center text-sm leading-relaxed">
                {pick(course.desc, locale)}
              </p>
              {index < offer.courses.length - 1 ? (
                <div className="text-gold/55 mt-6 flex justify-center gap-2" aria-hidden="true">
                  <span>·</span>
                  <span>·</span>
                  <span>·</span>
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </div>

      {/* Practical facts + CTA */}
      <footer className="border-sand/60 bg-bone border-t px-6 py-7 sm:px-9">
        <dl className="space-y-4">
          {offer.practical.map((fact) => (
            <div key={fact.labelKey} className="flex items-start gap-3">
              <Icon
                name={fact.labelKey === "orderByTitle" ? "calendar" : "clock"}
                size={17}
                className="text-gold mt-0.5 shrink-0"
              />
              <div>
                <dt className="text-slate text-[0.625rem] font-bold tracking-[0.18em] uppercase">
                  {dict.christmas[fact.labelKey]}
                </dt>
                <dd className="text-charcoal mt-0.5 text-sm">{pick(fact.value, locale)}</dd>
              </div>
            </div>
          ))}
        </dl>

        <a
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          className="btn btn-gold mt-7 w-full"
        >
          {ctaLabel}
          <Icon name="arrowUpRight" size={14} />
        </a>
      </footer>
    </article>
  );
}

export default async function ChristmasPage({ params }) {
  if (!christmas.active) notFound();

  const { locale } = await params;
  const dict = await getDictionary(locale);

  return (
    <>
      <PageHero
        priority
        image={christmas.image}
        eyebrow={dict.christmas.eyebrow}
        title={dict.christmas.title}
        lede={dict.christmas.intro}
      >
        {/* Anchor shortcuts so a phone visitor reaches the right menu in one tap. */}
        <div className="flex flex-wrap gap-3">
          {christmas.offers.map((offer) => (
            <a key={offer.id} href={`#${offer.id}`} className="btn btn-ghost">
              {pick(offer.title, locale)}
            </a>
          ))}
        </div>
      </PageHero>

      <section className="section">
        <div className="shell">
          <div className="grid items-start gap-5 lg:grid-cols-2 lg:gap-7">
            {christmas.offers.map((offer, index) => (
              <Reveal key={offer.id} delay={index * 110} className="h-full">
                <OfferCard offer={offer} locale={locale} dict={dict} />
              </Reveal>
            ))}
          </div>

          {/* A quiet closer, not a slab. The dark panel with two full-width
              buttons read as a banner dropped onto the page; this keeps the
              page's own register, with the phone number as the one thing that
              stands out. */}
          <Reveal className="border-gold/40 mx-auto mt-16 max-w-3xl border-t pt-10 text-center">
            <h2 className="display-md text-ink">{dict.christmas.questionsTitle}</h2>
            <p className="text-slate mx-auto mt-4 max-w-xl text-sm leading-relaxed">
              {dict.christmas.questionsBody}
            </p>

            <p className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              <a
                href={site.phone.href}
                className="font-display text-gold-deep hover:text-gold inline-flex items-center gap-2.5 text-2xl transition-colors duration-300 sm:text-3xl"
              >
                <Icon name="phone" size={20} />
                {site.phone.display}
              </a>
              <Link href={localePath(locale, "/contact")} className="link-gold">
                <Icon name="mail" size={14} />
                {dict.common.mailUs}
              </Link>
            </p>

            <p className="text-slate/70 mx-auto mt-8 max-w-xl text-xs leading-relaxed">
              {dict.common.allergens}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

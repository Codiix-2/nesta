import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { SectionHeading } from "@/components/Section";
import { upcomingEvents } from "@/content/events";
import { getDictionary, localePath } from "@/i18n";
import { pick } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import { RESERVE_HREF } from "@/lib/nav";
import { site } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({
    locale,
    pageKey: "events",
    path: "/evenementen",
    image: "/images/dishes/tt-nesta-20.jpg",
  });
}

const FACT_ICON = {
  courses: "plate",
  price: "wine",
  note: "sparkle",
  takeout: "bag",
  dinein: "plate",
};

function EventCard({ event, locale, dict, index }) {
  const href =
    event.cta === "christmas" ? localePath(locale, "/christmas") : localePath(locale, RESERVE_HREF);
  const label = event.cta === "christmas" ? dict.common.readMore : dict.nav.reserve;

  return (
    <article className="border-sand/70 grid overflow-hidden border bg-white lg:grid-cols-[0.85fr_1fr]">
      <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-full">
        <Image
          src={event.image}
          alt=""
          fill
          loading={index === 0 ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="p-7 sm:p-10">
        <p className="eyebrow">{pick(event.kicker, locale)}</p>
        <h3 className="display-md text-ink mt-3">{pick(event.title, locale)}</h3>
        <p className="text-gold-deep mt-2 flex items-center gap-2 text-sm">
          <Icon name="calendar" size={15} />
          {pick(event.when, locale)}
        </p>
        <span className="rule-gold mt-5 block" />
        <p className="text-slate mt-5 text-sm leading-relaxed">{pick(event.body, locale)}</p>

        <ul className="mt-6 space-y-2">
          {event.facts.map((fact) => (
            <li
              key={pick(fact.value, locale)}
              className="text-charcoal flex items-center gap-2.5 text-sm"
            >
              <Icon
                name={FACT_ICON[fact.icon] ?? "sparkle"}
                size={15}
                className="text-gold shrink-0"
              />
              {pick(fact.value, locale)}
            </li>
          ))}
        </ul>

        <Link href={href} className="btn btn-gold mt-8">
          {label}
          <Icon name="arrowRight" size={14} />
        </Link>
      </div>
    </article>
  );
}

export default async function EventsPage({ params }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const list = upcomingEvents();
  const { capacity } = site;

  return (
    <>
      <PageHero
        priority
        image="/images/dishes/tt-nesta-20.jpg"
        eyebrow={dict.events.eyebrow}
        title={dict.events.title}
        lede={dict.events.intro}
      />

      {/* Private events: the commercially important half, so it comes first. */}
      <section className="section">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow={dict.events.eyebrow}
                title={dict.events.privateTitle}
                as="h2"
              />

              {/* The headline condition: groups from 15, Tuesday and Wednesday.
                  Set as a figure rather than a notice box, so the number is the
                  first thing read and nothing has to be framed to matter. */}
              <Reveal className="border-gold mt-8 border-t pt-8">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-10">
                  <p className="shrink-0">
                    <span className="font-display text-gold block text-6xl leading-none sm:text-7xl">
                      {capacity.eventsFrom}
                      <span className="align-top text-3xl sm:text-4xl">+</span>
                    </span>
                    <span className="text-slate mt-2 block text-[0.5625rem] tracking-[0.26em] uppercase">
                      {dict.events.guestsLabel}
                    </span>
                  </p>
                  <div>
                    <p className="font-display text-ink text-2xl leading-snug sm:text-3xl">
                      {dict.events.privateLead}
                    </p>
                    <p className="text-slate mt-4 text-sm leading-relaxed">
                      {dict.events.privateBody}
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal className="mt-8" delay={80}>
                <h3 className="font-display text-ink text-2xl">{dict.events.menuBudgetTitle}</h3>
                <span className="rule-gold mt-3 block" />
                <p className="text-slate mt-4 text-sm leading-relaxed">
                  {dict.events.menuBudgetBody}
                </p>
              </Reveal>

              <Reveal className="mt-8" delay={140}>
                <h3 className="eyebrow">{dict.events.capacityTitle}</h3>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {[
                    {
                      icon: "users",
                      text: dict.events.capacityInside.replace("{n}", capacity.seatedInside),
                    },
                    {
                      icon: "users",
                      text: dict.events.capacityTerrace.replace("{n}", capacity.seatedTerrace),
                    },
                    {
                      icon: "sparkle",
                      text: dict.events.capacityStanding.replace("{n}", capacity.standing),
                    },
                  ].map((item) => (
                    <li key={item.text} className="text-charcoal flex items-center gap-2.5 text-sm">
                      <Icon name={item.icon} size={15} className="text-gold shrink-0" />
                      {item.text}
                    </li>
                  ))}
                </ul>
                <p className="text-slate mt-4 text-sm">{dict.events.capacityExtra}</p>
              </Reveal>
            </div>

            {/* Request panel */}
            <Reveal delay={200} className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              {/* The request panel used to be a black box, which sat on the
                  page as a heavy block and pulled the eye away from the copy
                  it belongs to. It carries the same weight here on a warm
                  cream ground with a gold hairline: lighter, and closer to the
                  rest of the house style. */}
              <div className="border-gold/45 bg-cream shadow-lift border p-7 sm:p-9">
                <h3 className="display-md text-ink">{dict.events.requestTitle}</h3>
                <span className="rule-gold mt-4 block" />
                <p className="text-slate mt-4 text-sm leading-relaxed">{dict.events.requestBody}</p>

                <Link
                  href={`${localePath(locale, "/contact")}?subject=event`}
                  className="btn btn-gold mt-7 w-full"
                >
                  {dict.events.requestCta}
                </Link>

                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  <a href={site.phone.href} className="btn btn-outline w-full">
                    <Icon name="phone" size={14} />
                    {site.phone.display}
                  </a>
                  <a href={`mailto:${site.email}`} className="btn btn-outline w-full">
                    <Icon name="mail" size={14} />
                    {dict.common.mailUs}
                  </a>
                </div>

                <p className="border-sand/70 text-slate mt-7 border-t pt-5 text-sm">
                  <span className="font-display text-gold-deep block text-lg">
                    {dict.events.ideaTitle}
                  </span>
                  {dict.events.ideaBody}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Upcoming events -------------------------------------------------- */}
      {list.length > 0 ? (
        <section className="section bg-bone">
          <div className="shell">
            <SectionHeading
              eyebrow={dict.events.eyebrow}
              title={dict.events.upcomingTitle}
              lede={dict.events.upcomingIntro}
              align="center"
            />

            <div className="mt-12 space-y-6">
              {list.map((event, index) => (
                <Reveal key={event.id} delay={index * 90}>
                  <EventCard event={event} locale={locale} dict={dict} index={index} />
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10 flex flex-wrap justify-center gap-2">
              {site.socials.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="border-sand text-slate hover:border-gold hover:text-gold-deep flex min-h-11 items-center gap-2 border px-4 text-xs tracking-[0.16em] uppercase transition-colors duration-300"
                >
                  <Icon
                    name={social.key}
                    size={15}
                    filled={social.key !== "instagram"}
                    strokeWidth={1.4}
                  />
                  {social.label}
                </a>
              ))}
            </Reveal>
          </div>
        </section>
      ) : null}
    </>
  );
}

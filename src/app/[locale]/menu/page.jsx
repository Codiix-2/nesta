import Link from "next/link";
import DishList from "@/components/DishList";
import Icon from "@/components/Icon";
import MenuFormulas from "@/components/MenuFormulas";
import MenuPageSwitch from "@/components/MenuPageSwitch";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { SectionHeading } from "@/components/Section";
import { menu } from "@/content/menu";
import { getDictionary, localePath } from "@/i18n";
import { longDate, pick, price } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import { RESERVE_HREF } from "@/lib/nav";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({
    locale,
    pageKey: "menu",
    path: "/menu",
    image: "/images/dishes/nesta-25.jpg",
  });
}

export default async function MenuPage({ params }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return (
    <>
      <PageHero
        priority
        image="/images/dishes/nesta-25.jpg"
        eyebrow={dict.menu.eyebrow}
        title={dict.menu.title}
        lede={dict.menu.intro}
      />

      <section className="section">
        <div className="shell shell-narrow">
          <MenuPageSwitch locale={locale} dict={dict} current="menu" />

          {menu.validFrom ? (
            <Reveal as="p" className="eyebrow mt-10 text-center">
              {dict.menu.updatedPrefix} {longDate(menu.validFrom, locale)}
            </Reveal>
          ) : null}

          {/* The menu itself, set as a single centred column. */}
          <Reveal className="mt-12">
            <p className="font-display text-gold-deep text-center text-xl tracking-[0.2em]">
              {menu.opener.name}
            </p>
            <div className="text-gold/60 my-7 flex justify-center gap-2" aria-hidden="true">
              <span>·</span>
              <span>·</span>
              <span>·</span>
            </div>

            <ol className="space-y-7">
              {menu.courses.map((course, index) => (
                <li key={course.name}>
                  <h2 className="font-display text-ink text-center text-2xl tracking-[0.12em] sm:text-[1.75rem]">
                    {course.name}
                  </h2>
                  <p className="text-slate mx-auto mt-2 max-w-md text-center text-sm leading-relaxed">
                    {pick(course.desc, locale)}
                  </p>
                  {index < menu.courses.length - 1 ? (
                    <div className="text-gold/60 mt-7 flex justify-center gap-2" aria-hidden="true">
                      <span>·</span>
                      <span>·</span>
                      <span>·</span>
                    </div>
                  ) : null}
                </li>
              ))}
            </ol>
          </Reveal>

          {/* Formulas */}
          <Reveal>
            <MenuFormulas
              locale={locale}
              dict={dict}
              className="border-gold/30 mt-16 border-t pt-10"
            />
          </Reveal>

          {/* Extras */}
          {menu.extras.length > 0 ? (
            <Reveal className="mt-10">
              <h2 className="eyebrow">{dict.menu.extrasTitle}</h2>
              <ul className="divide-sand/60 border-sand/60 mt-4 divide-y border-y">
                {menu.extras.map((extra) => (
                  <li
                    key={pick(extra.label, locale)}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4"
                  >
                    <div>
                      <p className="text-ink text-base">{pick(extra.label, locale)}</p>
                      {extra.note ? (
                        <p className="text-slate/80 mt-0.5 text-xs">{pick(extra.note, locale)}</p>
                      ) : null}
                    </div>
                    <p className="text-gold-deep">{price(extra.price, locale)}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}

          {/* A neutral label on purpose: booking reserves a table, not a menu.
              The guest chooses the formula at the table, so a button reading
              "book this menu" would promise a selection the booking flow does
              not make. */}
          <Reveal className="mt-10 flex justify-center">
            <Link href={localePath(locale, RESERVE_HREF)} className="btn btn-gold">
              {dict.menu.reserveCta}
              <Icon name="arrowRight" size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Lunch ------------------------------------------------------------ */}
      <section className="section-tight bg-bone">
        <div className="shell shell-narrow">
          <div className="border-gold/40 flex flex-col gap-8 border-t pt-10 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-md">
              <h2 className="display-md text-ink">{dict.menu.lunchTitle}</h2>
              <span className="rule-gold mt-4 block" />
              <p className="text-slate mt-4 text-sm">{dict.menu.lunchBody}</p>
              <p className="text-charcoal mt-2 text-sm">{pick(menu.lunch.label, locale)}</p>
            </div>
            <div className="shrink-0 text-left sm:text-right">
              <p className="font-display text-gold-deep text-5xl">
                {price(menu.lunch.price, locale)}
              </p>
              <p className="text-slate mt-1 text-xs tracking-[0.16em] uppercase">
                {dict.common.perPerson} · {menu.lunch.courses} {dict.menu.courses}
              </p>
              <Link href={localePath(locale, RESERVE_HREF)} className="btn btn-outline mt-5">
                {dict.nav.reserve}
              </Link>
            </div>
          </div>

          <p className="text-slate/80 mt-8 text-center text-xs leading-relaxed">
            {dict.common.allergens}
          </p>
        </div>
      </section>
    </>
  );
}

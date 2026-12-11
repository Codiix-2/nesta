import Framed from "@/components/Framed";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { SectionHeading } from "@/components/Section";
import { boutique } from "@/content/boutique";
import { getDictionary } from "@/i18n";
import { pick } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import { openingHours } from "@/lib/hours";
import { site } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({ locale, pageKey: "boutique", path: "/boutique", image: boutique.image });
}

export default async function BoutiquePage({ params }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const hours = openingHours(dict);

  return (
    <>
      <PageHero
        priority
        image={boutique.image}
        eyebrow={dict.boutique.eyebrow}
        title={dict.boutique.title}
        lede={dict.boutique.intro}
      />

      {/* The webshop is gone, say so plainly and immediately, so nobody hunts
          for an "add to cart" that will never appear.

          A light band rather than a black one: this is practical information,
          not a warning, and a dark slab directly under the photograph cut the
          page in two. The gold hairlines are enough to set it apart. */}
      <section className="border-gold/35 bg-cream border-y">
        <div className="shell py-8 sm:py-10">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Icon name="bag" size={26} className="text-gold shrink-0" />
            <div className="flex-1">
              <h2 className="font-display text-ink text-xl">{dict.boutique.noShopTitle}</h2>
              <p className="text-slate mt-1.5 max-w-3xl text-sm leading-relaxed">
                {dict.boutique.noShopBody.replace("{phone}", site.phone.display)}
              </p>
            </div>
            <a href={site.phone.href} className="btn btn-gold shrink-0">
              <Icon name="phone" size={15} />
              {site.phone.display}
            </a>
          </Reveal>
        </div>
      </section>

      {/* Visit ------------------------------------------------------------- */}
      <section className="section">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <Framed src="/images/dishes/nesta-10.jpg" aspect="aspect-[4/5]" />
          </Reveal>

          <div>
            <SectionHeading
              eyebrow={dict.boutique.eyebrow}
              title={dict.boutique.visitTitle}
              as="h2"
            />
            <p className="text-slate mt-5 text-sm leading-relaxed">{dict.boutique.visitBody}</p>

            <dl className="border-sand/60 mt-7 space-y-3 border-y py-6 text-sm">
              {hours.map((slot) => (
                <div key={slot.key} className="flex justify-between gap-4">
                  <dt className="text-charcoal">{slot.label}</dt>
                  <dd className="text-slate block text-right first-letter:uppercase">
                    {slot.days} · {slot.time}
                  </dd>
                </div>
              ))}
              <div className="flex justify-between gap-4">
                <dt className="text-charcoal">{dict.hours.boutique}</dt>
                <dd className="text-gold-deep text-right">{dict.hours.boutiqueNote}</dd>
              </div>
            </dl>

            <div className="border-gold mt-8 border-t pt-7">
              <h3 className="font-display text-ink flex items-center gap-2 text-xl">
                <Icon name="gift" size={19} className="text-gold" />
                {dict.boutique.giftTitle}
              </h3>
              <p className="text-slate mt-2 text-sm">{dict.boutique.giftBody}</p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={site.phone.href} className="btn btn-gold">
                {dict.boutique.appointmentCta}
              </a>
              <a
                href={site.maps}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-outline"
              >
                {dict.common.route}
                <Icon name="arrowUpRight" size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories ------------------------------------------------------- */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow={dict.boutique.eyebrow}
            title={dict.boutique.categoriesTitle}
            lede={dict.boutique.categoriesIntro}
          />

          {/* Columns rather than a grid. The lists run from two items to ten,
              and a grid aligns every row to its tallest cell, which left holes
              big enough to read as a mistake. Columns balance themselves. */}
          <div className="mt-14 gap-x-10 sm:columns-2 lg:columns-3">
            {boutique.categories.map((category, index) => (
              <Reveal
                key={category.id}
                delay={index * 70}
                className="border-sand/70 mb-12 break-inside-avoid border-t pt-7"
              >
                <h3 className="font-display text-ink text-xl">{pick(category.title, locale)}</h3>
                <span className="rule-gold mt-3 block" />
                <ul className="text-slate mt-4 space-y-1.5 text-sm">
                  {pick(category.items, locale).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="bg-gold mt-2 size-1 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Brands only. No products and no prices: this page exists to say
            what is in the store, and a price list invites exactly the online
            order the page has just explained is not possible. */}
      <section className="section-tight bg-bone">
        <div className="shell">
          <SectionHeading
            eyebrow={dict.boutique.eyebrow}
            title={dict.boutique.brandsTitle}
            lede={dict.boutique.brandsIntro}
            align="center"
          />

          <Reveal className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-x-3 gap-y-2">
            {boutique.brands.map((brand) => (
              <span
                key={brand}
                className="border-sand text-slate border bg-white px-4 py-2 text-xs tracking-[0.14em] uppercase"
              >
                {brand}
              </span>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}

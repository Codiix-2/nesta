import Link from "next/link";
import DishList from "@/components/DishList";
import Icon from "@/components/Icon";
import MenuPageSwitch from "@/components/MenuPageSwitch";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { carte } from "@/content/carte";
import { getDictionary, localePath } from "@/i18n";
import { pick } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import { RESERVE_HREF } from "@/lib/nav";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({
    locale,
    pageKey: "carte",
    path: "/a-la-carte",
    image: "/images/dishes/nesta-12.jpg",
  });
}

export default async function CartePage({ params }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return (
    <>
      <PageHero
        priority
        image="/images/dishes/nesta-12.jpg"
        eyebrow={dict.carte.eyebrow}
        title={dict.carte.title}
        lede={dict.carte.intro}
      />

      <section className="section">
        <div className="shell shell-narrow">
          <MenuPageSwitch locale={locale} dict={dict} current="carte" />

          {/* Jump links: the carte is long on a phone. */}
          <Reveal className="border-sand/60 mt-10 flex flex-wrap justify-center gap-2 border-b pb-8">
            {carte.sections.map((section) => (
              <a
                key={section.heading}
                href={`#${section.heading.toLowerCase().replace(/\s+/g, "-")}`}
                className="border-sand text-slate hover:border-gold hover:text-gold-deep border px-4 py-2 text-[0.6875rem] font-bold tracking-[0.16em] uppercase transition-colors duration-300"
              >
                {section.heading}
              </a>
            ))}
          </Reveal>

          <div className="mt-12 space-y-14">
            {carte.sections.map((section) => (
              <Reveal
                as="section"
                key={section.heading}
                id={section.heading.toLowerCase().replace(/\s+/g, "-")}
              >
                <header className="border-gold/40 mb-6 border-b pb-4">
                  <h2 className="font-display text-ink text-3xl tracking-[0.1em]">
                    {section.heading}
                  </h2>
                  <p className="text-gold-deep mt-1 text-xs tracking-[0.2em] uppercase">
                    {pick(section.title, locale)}
                  </p>
                </header>
                <DishList dishes={section.dishes} locale={locale} dict={dict} />
              </Reveal>
            ))}
          </div>

          <Reveal className="border-sand/60 mt-12 space-y-2 border-t pt-8 text-center">
            <p className="text-gold-deep text-xs tracking-[0.16em] uppercase">{dict.carte.note}</p>
            <p className="text-slate/80 text-xs leading-relaxed">{dict.common.allergens}</p>
          </Reveal>

          <Reveal className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={localePath(locale, RESERVE_HREF)} className="btn btn-gold">
              {dict.common.reserveTable}
              <Icon name="arrowRight" size={15} />
            </Link>
            <Link href={localePath(locale, "/menu")} className="btn btn-outline">
              {dict.nav.menu}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

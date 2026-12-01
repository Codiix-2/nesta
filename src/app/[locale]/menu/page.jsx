import MenuSwitch from "@/components/MenuSwitch";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { menu } from "@/content/menu";
import { getDictionary } from "@/i18n";
import { longDate, pick, price } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({
    locale,
    pageKey: "menu",
    path: "/menu",
    image: "/images/dishes/nesta-25.jpg",
  });
}

/**
 * The menu page.
 *
 * It carries the same switch the home page uses, so the set menu and the carte
 * are compared in place rather than across two pages. `/a-la-carte` therefore
 * no longer exists as a page of its own and redirects here (see
 * `next.config.mjs`): with the carte already on the home page and in this
 * switch, a third copy would only have the site competing with itself.
 *
 * What this page adds on top of the home page teaser is the supplements and the
 * date the menu is valid from, which is the reason it is worth its own URL.
 */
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
          {menu.validFrom ? (
            <Reveal as="p" className="eyebrow text-center">
              {dict.menu.updatedPrefix} {longDate(menu.validFrom, locale)}
            </Reveal>
          ) : null}

          <Reveal className="mt-10">
            <MenuSwitch locale={locale} dict={dict} showFullLink={false} />
          </Reveal>

          {menu.extras.length > 0 ? (
            <Reveal className="border-sand/70 mt-14 border-t pt-8">
              <h2 className="eyebrow">{dict.menu.extrasTitle}</h2>
              <ul className="divide-sand/60 mt-5 divide-y">
                {menu.extras.map((extra) => (
                  <li
                    key={pick(extra.label, locale)}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4 first:pt-0 last:pb-0"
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
        </div>
      </section>
    </>
  );
}

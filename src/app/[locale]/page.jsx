import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Icon from "@/components/Icon";
import Framed from "@/components/Framed";
import MenuSwitch from "@/components/MenuSwitch";
import Reveal from "@/components/Reveal";
import Reviews from "@/components/Reviews";
import { SectionHeading } from "@/components/Section";
import { getDictionary, localePath } from "@/i18n";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({ locale, pageKey: "home" });
}

export default async function HomePage({ params }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return (
    <>
      <Hero locale={locale} dict={dict} />

      {/* Welcome ---------------------------------------------------------- */}
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/brand/griet-kayes.jpg"
                alt="Griet & Kayes"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            {/* Gold frame, offset, the one decorative flourish on the page. */}
            <div
              aria-hidden="true"
              className="border-gold/45 pointer-events-none absolute -right-4 -bottom-4 hidden h-full w-full border sm:block"
            />
          </Reveal>

          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow={dict.home.welcomeEyebrow}
              title={dict.home.welcomeTitle}
              as="h2"
            />
            <div className="text-slate mt-6 space-y-4 text-base leading-[1.85]">
              {dict.home.welcomeBody.map((paragraph, index) => (
                <Reveal as="p" key={index} delay={index * 70}>
                  {paragraph}
                </Reveal>
              ))}
            </div>
            <Reveal as="p" delay={280} className="font-display text-gold-deep mt-6 text-xl">
              {dict.home.welcomeSignature}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Restaurant / Boutique, the two halves of the house ---------------- */}
      <section className="bg-ink">
        <div className="grid lg:grid-cols-2">
          {[
            {
              key: "restaurant",
              image: "/images/dishes/tt-nesta-20.jpg",
              alt: dict.home.restaurantTitle,
              title: dict.home.restaurantTitle,
              body: dict.home.restaurantBody,
              href: "/menu",
              cta: dict.common.viewMenu,
              internal: true,
            },
            {
              key: "boutique",
              image: "/images/brand/boutique.jpg",
              alt: dict.home.boutiqueTitle,
              title: dict.home.boutiqueTitle,
              body: dict.home.boutiqueBody,
              href: "/boutique",
              cta: dict.home.boutiqueCta,
              internal: true,
            },
          ].map((panel, index) => (
            <Reveal
              key={panel.key}
              delay={index * 120}
              className="group relative flex min-h-[32rem] flex-col justify-end overflow-hidden lg:min-h-[38rem]"
            >
              <Image
                src={panel.image}
                alt={panel.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-[1.04]"
              />
              {/* The stronger of the two scrims. These panels carry a full
                  paragraph, not just a title, and the soft wash left it sitting
                  over faces and flowers at barely readable contrast. */}
              <div className="scrim-bottom absolute inset-0" />
              <div className="relative z-10 p-7 sm:p-10 lg:p-14">
                <h2 className="display-md text-white">{panel.title}</h2>
                <span className="rule-gold mt-4 block" />
                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80">{panel.body}</p>
                <Link
                  href={localePath(locale, panel.href)}
                  className="link-gold text-gold-pale mt-6"
                >
                  {panel.cta}
                  <Icon name="arrowRight" size={14} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* The menu, switchable between the set menu and the carte ---------- */}
      <section className="section">
        <div className="shell shell-narrow">
          <SectionHeading
            eyebrow={dict.home.galleryEyebrow}
            title={dict.home.galleryTitle}
            lede={dict.home.galleryBody}
            align="center"
          />

          <Reveal className="mt-14">
            <MenuSwitch locale={locale} dict={dict} />
          </Reveal>
        </div>
      </section>

      {/* Events teaser ----------------------------------------------------- */}
      <section className="bg-umber relative overflow-hidden">
        <Image
          src="/images/dishes/nesta-28.jpg"
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="from-ink/95 via-ink/80 to-ink/35 absolute inset-0 bg-gradient-to-r"
        />
        <div className="shell section relative z-10">
          <div className="max-w-2xl">
            <p className="eyebrow eyebrow-on-dark">{dict.home.eventsTeaserEyebrow}</p>
            <h2 className="display-lg mt-4 text-white">{dict.home.eventsTeaserTitle}</h2>
            <span className="rule-gold mt-5 block" />
            <p className="lede mt-5 text-white/80">{dict.home.eventsTeaserBody}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={localePath(locale, "/evenementen")} className="btn btn-gold">
                {dict.home.eventsTeaserCta}
              </Link>
              <Link href={localePath(locale, "/contact")} className="btn btn-ghost">
                {dict.events.requestCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Reviews dict={dict} />
    </>
  );
}

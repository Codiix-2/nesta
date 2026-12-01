import Link from "next/link";
import Icon from "./Icon";
import Logo from "./Logo";
import Newsletter from "./Newsletter";
import { localePath } from "@/i18n";
import { openingHours } from "@/lib/hours";
import { RESERVE_HREF } from "@/lib/nav";
import { fullAddress, site } from "@/lib/site";

/**
 * The newsletter band.
 *
 * Deliberately not inside the footer: it is an invitation, and sitting in the
 * same dark slab as the opening hours and the VAT number it read as small
 * print.
 *
 * It sits on `paper` rather than `bone` and opens with a gold rule, because the
 * section it follows is usually the reviews, which are themselves on bone: two
 * beige blocks separated by a hairline read as one block with a line through
 * it. And it is kept compact on purpose, since it is a single field and a
 * button, not a chapter.
 */
function NewsletterBand({ locale, dict }) {
  return (
    <section className="bg-paper border-gold/35 border-b-sand/70 border-t border-b">
      <div className="shell py-10 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-14">
          <div>
            <p className="eyebrow">{dict.newsletter.eyebrow}</p>
            <h2 className="font-display text-ink mt-2 text-2xl sm:text-3xl">
              {dict.newsletter.title}
            </h2>
            <p className="text-slate mt-2 max-w-md text-sm leading-relaxed">
              {dict.newsletter.body}
            </p>
          </div>
          <Newsletter locale={locale} dict={dict} tone="light" />
        </div>
      </div>
    </section>
  );
}

export default function Footer({ locale, dict, nav }) {
  const hours = openingHours(dict);

  return (
    <>
      <NewsletterBand locale={locale} dict={dict} />

      <footer className="bg-ink text-bone">
        <div className="shell py-14 sm:py-16">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:gap-10">
            {/* Identity + address */}
            <div>
              <Logo locale={locale} height={64} />
              <p className="text-gold mt-5 text-sm tracking-[0.18em] uppercase">{site.tagline}</p>
              <address className="text-sand/80 mt-5 text-sm leading-relaxed not-italic">
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.city}
              </address>
              <a
                href={site.maps}
                target="_blank"
                rel="noreferrer noopener"
                className="link-gold text-gold mt-4"
              >
                {dict.common.route}
                <Icon name="arrowUpRight" size={14} />
              </a>
            </div>

            {/* Contact */}
            <div>
              <h2 className="eyebrow eyebrow-on-dark">{dict.footer.info}</h2>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <a
                    href={site.phone.href}
                    className="text-sand/85 hover:text-gold flex items-center gap-3 transition-colors duration-300"
                  >
                    <Icon name="phone" size={15} className="text-gold shrink-0" />
                    {site.phone.display}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-sand/85 hover:text-gold flex items-center gap-3 transition-colors duration-300"
                  >
                    <Icon name="mail" size={15} className="text-gold shrink-0" />
                    {site.email}
                  </a>
                </li>
                <li className="text-sand/60 flex items-center gap-3">
                  <Icon name="pin" size={15} className="text-gold/70 shrink-0" />
                  {dict.footer.vat} {site.vat}
                </li>
              </ul>

              <h2 className="eyebrow eyebrow-on-dark mt-8">{dict.footer.followUs}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {site.socials.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={social.label}
                    className="text-bone/70 hover:border-gold hover:bg-gold flex size-11 items-center justify-center border border-white/15 transition-colors duration-300 hover:text-white"
                  >
                    <Icon
                      name={social.key}
                      size={18}
                      filled={social.key !== "instagram"}
                      strokeWidth={1.4}
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Hours */}
            <div>
              <h2 className="eyebrow eyebrow-on-dark">{dict.common.openingHours}</h2>
              <dl className="mt-5 space-y-4 text-sm">
                {hours.map((slot) => (
                  <div key={slot.key}>
                    <dt className="text-gold">{slot.label}</dt>
                    <dd className="text-sand/80 mt-0.5">
                      <span className="block first-letter:uppercase">{slot.days}</span>
                      <span className="block">{slot.time}</span>
                    </dd>
                  </div>
                ))}
                <div>
                  <dt className="text-gold">{dict.hours.boutique}</dt>
                  <dd className="text-sand/80 mt-0.5">{dict.hours.boutiqueNote}</dd>
                </div>
              </dl>
              <p className="text-sand/50 mt-4 text-xs">{dict.hours.closedNote}</p>
            </div>

            {/* Navigation */}
            <div>
              <h2 className="eyebrow eyebrow-on-dark">{dict.footer.navTitle}</h2>
              <ul className="mt-5 space-y-2.5 text-sm">
                {nav.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={localePath(locale, item.href)}
                      className="text-sand/80 hover:text-gold transition-colors duration-300"
                    >
                      {dict.nav[item.key]}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={localePath(locale, RESERVE_HREF)}
                className="btn btn-gold mt-7 w-full sm:w-auto"
              >
                {dict.nav.reserve}
              </Link>
            </div>
          </div>

          {/* Awards, as their own marks. A guest recognises the Michelin disc and
            the Gault&Millau toque at a glance; the same thing spelled out in
            small caps has to be read first. */}
          <div className="mt-14 border-t border-white/8 pt-9">
            <p className="eyebrow eyebrow-on-dark">{dict.home.awardsTitle}</p>
            <ul className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-6">
              {site.awards.map((award) => (
                <li key={award.key}>
                  <a
                    href={award.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    title={award.label}
                    className="block opacity-85 transition-opacity duration-300 hover:opacity-100"
                  >
                    {/* A plain <img>, not next/image: these are 2 to 24 kB PNGs
                        that are already as small as they get, and routing them
                        through the optimizer only risks it serving a variant
                        narrower than the size they are displayed at. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={award.logo}
                      alt={award.label}
                      width={award.width}
                      height={award.height}
                      loading="lazy"
                      decoding="async"
                      style={{ height: award.maxHeight, width: "auto" }}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/8">
          <div className="shell text-sand/50 flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {site.legalName}. {dict.footer.rights}.
            </p>
            <nav aria-label={dict.footer.info} className="flex flex-wrap gap-x-6 gap-y-2">
              <a
                href="https://boutique.nesta.style/terms-of-use"
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-gold transition-colors duration-300"
              >
                {dict.footer.terms}
              </a>
              <a
                href="https://boutique.nesta.style/privacy"
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-gold transition-colors duration-300"
              >
                {dict.footer.privacy}
              </a>
              <span className="text-sand/35">{fullAddress}</span>
              <span className="text-sand/45">
                {dict.footer.builtBy}{" "}
                <a
                  href={site.builtBy.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:text-gold text-sand/70 transition-colors duration-300"
                >
                  {site.builtBy.name}
                </a>
              </span>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}

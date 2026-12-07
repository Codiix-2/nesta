import Link from "next/link";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { PageHeader } from "@/components/Section";
import { getDictionary, localePath } from "@/i18n";
import { openingHours } from "@/lib/hours";
import { buildMetadata } from "@/lib/metadata";
import { RESERVE_HREF } from "@/lib/nav";
import { fullAddress, site } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({ locale, pageKey: "contact", path: "/contact" });
}

export default async function ContactPage({ params }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const hours = openingHours(dict);

  const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
    `${site.name}, ${fullAddress}`,
  )}&output=embed&hl=${locale}`;

  return (
    <>
      <PageHeader
        eyebrow={dict.contact.eyebrow}
        title={dict.contact.title}
        lede={dict.contact.intro}
      />

      <section className="section-tight">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          {/* Details ------------------------------------------------------ */}
          <div className="space-y-4">
            {/* Booking is not a contact-form job, point at the widget first.
                It is also the single thing most visitors came for, so it is the
                one block on the page carrying weight: a warm cream ground, a
                gold hairline and a real button, rather than a text link that
                disappears between the info cards. Light, not dark: the lift
                comes from the ground and the rule, not from a black panel. */}
            <Reveal className="border-gold/55 bg-cream shadow-lift border p-6 sm:p-8">
              <p className="eyebrow flex items-center gap-2">
                <Icon name="calendar" size={14} className="text-gold" />
                {dict.nav.reserve}
              </p>
              <h2 className="display-md text-ink mt-3">{dict.contact.reserveNoteTitle}</h2>
              <span className="rule-gold mt-4 block" />
              <p className="text-slate mt-4 text-sm leading-relaxed">
                {dict.contact.reserveNoteBody}
              </p>
              <Link
                href={localePath(locale, RESERVE_HREF)}
                className="btn btn-gold mt-6 w-full sm:w-auto"
              >
                {dict.common.reserveTable}
                <Icon name="arrowRight" size={14} />
              </Link>
            </Reveal>

            <Reveal delay={60} className="card p-6">
              <h2 className="eyebrow">{dict.common.address}</h2>
              <address className="text-charcoal mt-3 text-sm leading-relaxed not-italic">
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.city}
                <br />
                {site.address.countryName}
              </address>
              <a
                href={site.maps}
                target="_blank"
                rel="noreferrer noopener"
                className="link-gold mt-4"
              >
                {dict.common.route}
                <Icon name="arrowUpRight" size={13} />
              </a>

              <dl className="border-sand/60 mt-6 space-y-3 border-t pt-5 text-sm">
                <div className="flex items-center gap-3">
                  <dt className="sr-only">{dict.common.phone}</dt>
                  <Icon name="phone" size={15} className="text-gold shrink-0" />
                  <dd>
                    <a href={site.phone.href} className="text-charcoal hover:text-gold-deep">
                      {site.phone.display}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center gap-3">
                  <dt className="sr-only">{dict.common.email}</dt>
                  <Icon name="mail" size={15} className="text-gold shrink-0" />
                  <dd>
                    <a
                      href={`mailto:${site.email}`}
                      className="text-charcoal hover:text-gold-deep break-all"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={120} className="card p-6">
              <h2 className="eyebrow">{dict.common.openingHours}</h2>
              <dl className="mt-4 space-y-3 text-sm">
                {hours.map((slot) => (
                  <div key={slot.key} className="flex justify-between gap-4">
                    <dt className="text-charcoal">{slot.label}</dt>
                    <dd className="text-slate text-right">
                      <span className="block first-letter:uppercase">{slot.days}</span>
                      <span className="text-gold-deep block">{slot.time}</span>
                    </dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4">
                  <dt className="text-charcoal">{dict.hours.boutique}</dt>
                  <dd className="text-slate text-right">{dict.hours.boutiqueNote}</dd>
                </div>
              </dl>
              <p className="border-sand/60 text-slate/80 mt-4 border-t pt-3 text-xs">
                {dict.hours.closedNote}
              </p>
            </Reveal>

            <Reveal delay={180} className="card p-6">
              <h2 className="eyebrow">{dict.contact.parkingTitle}</h2>
              <p className="text-slate mt-2 text-sm">{dict.contact.parkingBody}</p>

              <h2 className="eyebrow mt-6">{dict.footer.followUs}</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {site.socials.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={social.label}
                    className="border-sand text-slate hover:border-gold hover:bg-gold flex size-11 items-center justify-center border transition-colors duration-300 hover:text-white"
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
            </Reveal>
          </div>

          {/* Form --------------------------------------------------------- */}
          <Reveal delay={80}>
            <div className="border-sand/70 border bg-white p-6 sm:p-9">
              <h2 className="display-md text-ink">{dict.contact.formTitle}</h2>
              <span className="rule-gold mt-4 block" />
              <div className="mt-8">
                <Suspense fallback={<p className="text-slate text-sm">{dict.common.loading}</p>}>
                  <ContactForm locale={locale} dict={dict} />
                </Suspense>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map -------------------------------------------------------------- */}
      <section aria-label={dict.common.route} className="border-sand/60 border-t">
        <iframe
          src={mapsEmbed}
          title={`${site.name}, ${fullAddress}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[22rem] w-full border-0 grayscale-[0.35] sm:h-[28rem]"
        />
      </section>
    </>
  );
}

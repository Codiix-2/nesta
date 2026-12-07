import Link from "next/link";
import BookingWidget from "@/components/BookingWidget";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { PageHeader } from "@/components/Section";
import { getDictionary, localePath } from "@/i18n";
import { openingHours } from "@/lib/hours";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({ locale, pageKey: "reserve", path: "/reserveren" });
}

export default async function ReservePage({ params }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const hours = openingHours(dict);

  return (
    <>
      <PageHeader
        eyebrow={dict.reserve.eyebrow}
        title={dict.reserve.title}
        lede={dict.reserve.intro}
      />

      <section className="section-tight">
        <div className="shell grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
          <div>
            <BookingWidget locale={locale} dict={dict} />
          </div>

          <aside className="space-y-4">
            {/* Opening hours, right next to the widget, the question every
                guest asks before picking a slot. */}
            <div className="card p-6">
              <h2 className="eyebrow flex items-center gap-2">
                <Icon name="clock" size={16} className="text-gold" />
                {dict.common.openingHours}
              </h2>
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
              </dl>
              <p className="border-sand/60 text-slate/80 mt-4 border-t pt-3 text-xs">
                {dict.hours.closedNote}
              </p>
            </div>

            <div className="card p-6">
              <h2 className="eyebrow flex items-center gap-2">
                <Icon name="users" size={16} className="text-gold" />
                {dict.reserve.groupsTitle}
              </h2>
              <p className="text-slate mt-3 text-sm">{dict.reserve.groupsBody}</p>
              <Link href={localePath(locale, "/evenementen")} className="link-gold mt-4">
                {dict.reserve.groupsCta}
                <Icon name="arrowRight" size={13} />
              </Link>
            </div>

            <div className="border-gold/45 bg-cream border p-6">
              <h2 className="eyebrow flex items-center gap-2">
                <Icon name="phone" size={16} className="text-gold" />
                {dict.reserve.byPhoneTitle}
              </h2>
              <p className="text-slate mt-3 text-sm">
                {dict.reserve.byPhoneBody.replace("{phone}", site.phone.display)}
              </p>
              <a href={site.phone.href} className="btn btn-gold mt-5 w-full">
                {site.phone.display}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

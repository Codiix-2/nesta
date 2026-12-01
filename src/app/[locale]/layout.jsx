import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getDictionary } from "@/i18n";
import { isLocale, locales, localeTags } from "@/i18n/config";
import { navItems } from "@/lib/nav";
import { openingHoursSpecification } from "@/lib/hours";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/**
 * Structured data for the restaurant itself. Emitted once, in the layout, so
 * Google reads consistent hours, address and price range from every page.
 */
function restaurantSchema(locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${site.url}/#restaurant`,
    name: site.name,
    legalName: site.legalName,
    url: `${site.url}/${locale}`,
    image: `${site.url}/images/brand/social-preview.jpg`,
    logo: `${site.url}/images/brand/nesta-logo.png`,
    telephone: site.phone.href.replace("tel:", ""),
    email: site.email,
    priceRange: "€€€",
    servesCuisine: ["Fine dining", "Italian", "Belgian"],
    acceptsReservations: site.booking.directUrl,
    currenciesAccepted: "EUR",
    vatID: site.vat,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", ...site.geo },
    hasMap: site.maps,
    openingHoursSpecification: openingHoursSpecification(),
    sameAs: site.socials.map((social) => social.href),
    award: site.awards.filter((a) => a.note).map((a) => `${a.label} ${a.note}`),
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const nav = navItems();

  return (
    <div lang={localeTags[locale]} className="flex min-h-dvh flex-col">
      <Header locale={locale} dict={dict} nav={nav} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer locale={locale} dict={dict} nav={nav} />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger -- JSON-LD has no other delivery mechanism.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema(locale)) }}
      />
    </div>
  );
}

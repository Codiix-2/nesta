/**
 * Single source of truth for everything that is *about the business* rather
 * than about a page: address, hours, socials, booking ids.
 *
 * If a phone number or an opening hour changes, it changes here and nowhere
 * else, the footer, the contact page, the JSON-LD and the click-to-call all
 * read from this object.
 */

export const site = {
  name: "NESTA",
  legalName: "NESTA BV",
  tagline: "Fine dining & lifestyle",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.nesta.style",
  vat: "BE0867424478",

  address: {
    street: "Bergensesteenweg 500",
    postalCode: "1600",
    city: "Sint-Pieters-Leeuw",
    country: "BE",
    countryName: "België",
  },
  geo: { latitude: 50.7750549, longitude: 4.2680931 },
  /**
   * Google listing. The old site linked a `maps.app.goo.gl` short URL, which
   * Google has since retired: it now resolves to "Dynamic Link Not Found".
   * This `cid` form is the stable one.
   */
  maps: "https://www.google.com/maps?cid=16860096595149712415",

  phone: { display: "02 361 34 66", href: "tel:+3223613466" },
  email: "info@nesta.style",

  /** Kitchen service windows. `days` are ISO weekday numbers (1 = Monday). */
  hours: [
    { key: "lunch", days: [2, 3, 4, 5], opens: "12:00", closes: "14:00" },
    { key: "dinner", days: [4, 5, 6], opens: "19:00", closes: "21:00" },
  ],

  socials: [
    { key: "instagram", label: "Instagram", href: "https://www.instagram.com/nesta_style/" },
    { key: "facebook", label: "Facebook", href: "https://www.facebook.com/Nesta.style" },
    {
      key: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/nesta-food-lifestyle/",
    },
  ],

  /**
   * Accolades, shown as their official marks. A guest recognises the Michelin
   * disc and the Gault&Millau toque at a glance, where the same thing spelled
   * out in small caps has to be read first.
   *
   * `label` is the accessible name and the tooltip, not visible text. The word
   * "Selected" is deliberately not in it: it is a real Michelin tier, for
   * restaurants listed in the guide without a star or Bib Gourmand, but the
   * official e-label carries only "MICHELIN 2025", so claiming more on the
   * image's behalf would be putting words in the guide's mouth.
   */
  awards: [
    {
      key: "michelin",
      label: "Guide MICHELIN 2025",
      logo: "/images/awards/michelin-2025.png",
      width: 125,
      height: 125,
      maxHeight: 54,
      href: "https://guide.michelin.com/us/en/vlaams-brabant/sint-pieters-leeuw/restaurant/nesta",
    },
    {
      key: "gaultmillau",
      label: "Gault&Millau 14/20",
      logo: "/images/awards/gault-millau-14.png",
      width: 900,
      height: 480,
      maxHeight: 54,
      href: "https://www.gaultmillau.be/en/restaurants/nesta-sint-pieters-leeuw",
    },
    {
      key: "lifestyle",
      label: "Lifestyle Vlaanderen",
      logo: "/images/awards/lifestyle-vlaanderen.png",
      width: 200,
      height: 200,
      maxHeight: 54,
      href: "https://lifestyle.vlaanderen/edities/",
    },
  ],

  /**
   * TableFever, the existing booking system. The widget is embedded in-page;
   * `directUrl` is the hosted fallback for when a visitor blocks the embed, and
   * `cateringUrl` is the separate flow used for Christmas take-out.
   */
  booking: {
    provider: "TableFever",
    restoHashId: "dv8OZ",
    restoToken: "1a69de962fc923a2839250bff5173ab1",
    restoThemeId: "KvBMK",
    baseHref: "https://widget.tablefever.com",
    directUrl: "https://www.tablefever.com/en/restaurant/dv8OZ/nesta",
    cateringUrl: "https://www-v1.tablefever.com/nl/catering-kiezen/nesta/dv8OZ",
  },

  /**
   * Google. `placeId` drives the live review feed and the review-writing link;
   * set NEXT_PUBLIC_GOOGLE_PLACE_ID to light both up.
   */
  google: {
    /**
     * Derived from the listing's ftid and verified against
     * search.google.com/local/writereview, which is what the review button
     * opens. Overridable by env if the listing is ever recreated.
     */
    placeId: process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID ?? "ChIJq0K8xpnPw0cRH-yrUIYY--k",
  },

  boutiqueUrl: "https://boutique.nesta.style/",

  /** Credit in the footer. */
  builtBy: { name: "Codiix", href: "https://www.codiix.be" },

  /** Private events: the floor capacity quoted on the events page. */
  capacity: { seatedInside: 40, seatedTerrace: 60, standing: 100, eventsFrom: 15 },
};

/** `https://search.google.com/...` deep link that opens the "write a review" dialog. */
export function googleReviewUrl() {
  return site.google.placeId
    ? `https://search.google.com/local/writereview?placeid=${site.google.placeId}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${site.name} ${site.address.street} ${site.address.city}`,
      )}`;
}

/** `https://www.google.com/maps/...` deep link to all reviews. */
export function googleReviewsUrl() {
  return site.google.placeId
    ? `https://search.google.com/local/reviews?placeid=${site.google.placeId}`
    : site.maps;
}

export const fullAddress = `${site.address.street}, ${site.address.postalCode} ${site.address.city}`;

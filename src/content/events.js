/**
 * Upcoming events on the events page.
 *
 * Events with a `until` date in the past are filtered out automatically, so an
 * event that has passed does not need to be deleted by hand.
 */
export const events = [
  {
    id: "cena-italiana",
    image: "/images/dishes/nesta-22.jpg",
    kicker: { nl: "Maandelijks", fr: "Chaque mois", en: "Monthly" },
    title: "Cena Italiana",
    when: {
      nl: "Elke donderdagavond",
      fr: "Chaque jeudi soir",
      en: "Every Thursday evening",
    },
    until: null,
    body: {
      nl: "Een nieuwe traditie bij NESTA. Elke donderdagavond nodigt chef Kayes u uit voor zijn Cena Italiana: een maandelijks terugkerend driegangenmenu, geïnspireerd door de seizoenen en door zijn passie voor de Italiaanse keuken. Elke editie brengt een nieuwe culinaire creatie, en het aantal plaatsen is bewust beperkt.",
      fr: "Une nouvelle tradition chez NESTA. Chaque jeudi soir, le chef Kayes vous invite à sa Cena Italiana : un menu trois services renouvelé chaque mois, inspiré par les saisons et par sa passion pour la cuisine italienne. Chaque édition apporte une nouvelle création, et le nombre de places est volontairement limité.",
      en: "A new tradition at NESTA. Every Thursday evening chef Kayes invites you to his Cena Italiana: a three-course menu that changes monthly, inspired by the seasons and by his passion for Italian cooking. Each edition brings a new creation, and seating is deliberately limited.",
    },
    facts: [
      {
        icon: "courses",
        value: { nl: "3-gangenmenu", fr: "Menu 3 services", en: "Three-course menu" },
      },
      { icon: "price", value: { nl: "€58 p.p.", fr: "58 € p.p.", en: "€58 per person" } },
      {
        icon: "note",
        value: {
          nl: "Exclusief dranken",
          fr: "Boissons non comprises",
          en: "Drinks not included",
        },
      },
    ],
    cta: "booking",
  },
  {
    id: "christmas",
    image: "/images/dishes/nesta-28.jpg",
    kicker: { nl: "Kerst 2026", fr: "Noël 2026", en: "Christmas 2026" },
    title: { nl: "Kerstdagen", fr: "Jours de Noël", en: "The Christmas days" },
    when: { nl: "24 & 25 december", fr: "24 & 25 décembre", en: "24 & 25 December" },
    until: "2026-12-26",
    body: {
      nl: "Op 24 december stellen wij ons kerstmenu samen om thuis af te werken. Op kerstdag zelf ontvangen wij u voor de kerstlunch aan onze tafel. Alle gerechten, prijzen en afhaaluren vindt u op de kerstpagina.",
      fr: "Le 24 décembre, nous préparons notre menu de Noël à finaliser chez vous. Le jour de Noël, nous vous recevons pour le déjeuner à notre table. Tous les plats, prix et heures de retrait se trouvent sur la page de Noël.",
      en: "On 24 December we put together our Christmas menu for you to finish at home. On Christmas Day itself we welcome you for Christmas lunch at our table. All dishes, prices and collection times are on the Christmas page.",
    },
    facts: [
      {
        icon: "takeout",
        value: {
          nl: "Take-out op 24/12, €78 p.p.",
          fr: "À emporter le 24/12, 78 € p.p.",
          en: "Take-out on 24/12, €78 per person",
        },
      },
      {
        icon: "dinein",
        value: {
          nl: "Lunch-in op 25/12, €98 p.p.",
          fr: "Déjeuner le 25/12, 98 € p.p.",
          en: "Lunch-in on 25/12, €98 per person",
        },
      },
    ],
    cta: "christmas",
  },
];

/** Drops events whose `until` date has passed. */
export function upcomingEvents(now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  return events.filter((event) => !event.until || event.until >= today);
}

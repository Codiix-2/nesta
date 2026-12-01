/**
 * The Christmas campaign page.
 *
 * Set `active: false` to take the page offline, it then 404s and disappears
 * from the navigation, the sitemap and the home page on its own. Next year,
 * bump `year`, the dates and the dishes and flip it back on.
 */
export const christmas = {
  active: true,
  year: 2026,

  /** Hero image, from `public/images/dishes/`. */
  image: "/images/dishes/nesta-32.jpg",

  offers: [
    {
      id: "takeout",
      kind: "takeout",
      title: { nl: "Take-out 24/12", fr: "À emporter 24/12", en: "Take-out 24/12" },
      lead: {
        nl: "Vier gangen om thuis af te werken, met duidelijke instructies erbij.",
        fr: "Quatre services à finaliser chez vous, instructions comprises.",
        en: "Four courses to finish at home, instructions included.",
      },
      price: 78,
      opener: { name: "BOCCONCINI" },
      courses: [
        {
          name: "SALMONE",
          desc: {
            nl: "Mozaïek van licht gerookte zalm · Avocado · Dille",
            fr: "Mosaïque de saumon légèrement fumé · Avocat · Aneth",
            en: "Mosaic of lightly smoked salmon · Avocado · Dill",
          },
        },
        {
          name: "BRANZINO",
          desc: {
            nl: "Lijnzeebaars · Butternut · Kokkels · Verbena",
            fr: "Bar de ligne · Butternut · Coques · Verveine",
            en: "Line-caught sea bass · Butternut squash · Cockles · Verbena",
          },
        },
        {
          name: "FAGIANO",
          desc: {
            nl: "Fazant · Witloof · Veenbessen · Knolselder · Fine Champagne",
            fr: "Faisan · Chicon · Cranberries · Céleri-rave · Fine Champagne",
            en: "Pheasant · Chicory · Cranberries · Celeriac · Fine Champagne",
          },
        },
        {
          name: "CIOCCOLATO",
          desc: {
            nl: "Chocolade · Praline · Vanille",
            fr: "Chocolat · Praliné · Vanille",
            en: "Chocolate · Praline · Vanilla",
          },
        },
      ],
      practical: [
        {
          labelKey: "pickupTitle",
          value: {
            nl: "Donderdag 24 december, tussen 16.00 en 17.00 uur",
            fr: "Jeudi 24 décembre, entre 16h00 et 17h00",
            en: "Thursday 24 December, between 16.00 and 17.00",
          },
        },
        {
          labelKey: "orderByTitle",
          value: {
            nl: "Zondag 20 december",
            fr: "Dimanche 20 décembre",
            en: "Sunday 20 December",
          },
        },
      ],
      /** `catering` routes to the TableFever catering flow, `booking` to the table widget. */
      cta: "catering",
    },
    {
      id: "lunch",
      kind: "dinein",
      title: { nl: "Lunch-in 25/12", fr: "Déjeuner 25/12", en: "Lunch-in 25/12" },
      lead: {
        nl: "Vijf gangen aan onze tafel, op kerstdag zelf.",
        fr: "Cinq services à notre table, le jour de Noël.",
        en: "Five courses at our table, on Christmas Day itself.",
      },
      price: 98,
      opener: { name: "BOCCONCINI" },
      courses: [
        {
          name: "SALMONE",
          desc: {
            nl: "Mozaïek van licht gerookte zalm · Avocado · Dille",
            fr: "Mosaïque de saumon légèrement fumé · Avocat · Aneth",
            en: "Mosaic of lightly smoked salmon · Avocado · Dill",
          },
        },
        {
          name: "BRANZINO",
          desc: {
            nl: "Lijnzeebaars · Butternut · Kokkels · Verbena",
            fr: "Bar de ligne · Butternut · Coques · Verveine",
            en: "Line-caught sea bass · Butternut squash · Cockles · Verbena",
          },
        },
        {
          name: "RAVIOLO APERTO ALL'ASTICE",
          desc: {
            nl: "Open ravioli · Bretoense kreeft · Ricotta · Citrus",
            fr: "Ravioli ouvert · Homard breton · Ricotta · Agrumes",
            en: "Open ravioli · Breton lobster · Ricotta · Citrus",
          },
        },
        {
          name: "FAGIANO",
          desc: {
            nl: "Fazant · Witloof · Veenbessen · Knolselder · Fine Champagne",
            fr: "Faisan · Chicon · Cranberries · Céleri-rave · Fine Champagne",
            en: "Pheasant · Chicory · Cranberries · Celeriac · Fine Champagne",
          },
        },
        {
          name: "CIOCCOLATO",
          desc: {
            nl: "Chocolade · Praline · Vanille",
            fr: "Chocolat · Praliné · Vanille",
            en: "Chocolate · Praline · Vanilla",
          },
        },
      ],
      practical: [
        {
          labelKey: "seatingTitle",
          value: {
            nl: "Vrijdag 25 december, vanaf 12.00 uur",
            fr: "Vendredi 25 décembre, à partir de 12h00",
            en: "Friday 25 December, from 12.00",
          },
        },
        {
          labelKey: "orderByTitle",
          value: {
            nl: "Zondag 20 december",
            fr: "Dimanche 20 décembre",
            en: "Sunday 20 December",
          },
        },
      ],
      cta: "booking",
    },
  ],
};

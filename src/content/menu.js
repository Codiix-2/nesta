/**
 * The seasonal set menu. Replaced roughly every six weeks.
 *
 * `validFrom` is shown to the guest as "menu valid from <date>" and is the only
 * thing that needs touching besides the dishes themselves.
 */
export const menu = {
  validFrom: "2026-11-18",

  /** Amuse that opens every menu. Kept separate because it has no description. */
  opener: { name: "BOCCONCINI" },

  courses: [
    {
      name: "CAPESANTE",
      desc: {
        nl: "Sint-jakobsvrucht · Noordzeekrab · Avocado · Granny Smith",
        fr: "Saint-Jacques · Crabe de la mer du Nord · Avocat · Granny Smith",
        en: "Scallop · North Sea crab · Avocado · Granny Smith",
      },
    },
    {
      name: "RIGATONI",
      desc: {
        nl: "Rigatoni · Guanciale · Butternut · Pecorino Romano",
        fr: "Rigatoni · Guanciale · Butternut · Pecorino Romano",
        en: "Rigatoni · Guanciale · Butternut squash · Pecorino Romano",
      },
    },
    {
      name: "ORATA",
      desc: {
        nl: "Filet van goudbrasem · Bloemkool · Grijze garnalen",
        fr: "Filet de daurade royale · Chou-fleur · Crevettes grises",
        en: "Fillet of gilthead bream · Cauliflower · Grey shrimp",
      },
    },
    {
      name: "FAGIANO",
      desc: {
        nl: "Fazant · Vollegrondswitloof · Knolselder · Pommes Dauphine",
        fr: "Faisan · Chicon de pleine terre · Céleri-rave · Pommes Dauphine",
        en: "Pheasant · Field-grown chicory · Celeriac · Pommes Dauphine",
      },
    },
    {
      name: "MANGO",
      desc: {
        nl: "Mangosorbet · Yoghurtparfait · Crème anglaise met Amaretto",
        fr: "Sorbet à la mangue · Parfait au yaourt · Crème anglaise à l'Amaretto",
        en: "Mango sorbet · Yoghurt parfait · Crème anglaise with Amaretto",
      },
    },
  ],

  /** The four formulas the guest chooses between. */
  formulas: [
    { courses: 4, price: 72, wine: false },
    { courses: 4, price: 108, wine: true },
    { courses: 5, price: 88, wine: false },
    { courses: 5, price: 130, wine: true },
  ],

  extras: [
    {
      price: 16,
      label: {
        nl: "Assortiment kazen",
        fr: "Assortiment de fromages",
        en: "Selection of cheeses",
      },
      note: {
        nl: "In plaats van dessert: + €9",
        fr: "En remplacement du dessert : + 9 €",
        en: "Instead of dessert: + €9",
      },
    },
  ],

  lunch: {
    price: 49,
    courses: 2,
    label: {
      nl: "Middagmenu volgens marktaanbod",
      fr: "Menu du midi selon le marché",
      en: "Midday menu following the market",
    },
  },
};

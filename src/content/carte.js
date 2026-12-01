/**
 * The à la carte list. Replaced together with the set menu, every six weeks.
 *
 * Sections keep their Italian headings; `title` is the translated subtitle that
 * sits under the heading.
 */
export const carte = {
  validFrom: "2026-11-18",

  sections: [
    {
      heading: "PER COMINCIARE",
      title: { nl: "Om te beginnen", fr: "Pour commencer", en: "To begin" },
      dishes: [
        {
          name: "PROSCIUTTO CRUDO & PIADINA ROMAGNOLA",
          price: 22,
          desc: {
            nl: "Rauwe ham · Piadina uit de Romagna",
            fr: "Jambon cru · Piadina de Romagne",
            en: "Cured ham · Piadina from Romagna",
          },
        },
      ],
    },
    {
      heading: "ANTIPASTI",
      title: { nl: "Voorgerechten", fr: "Entrées", en: "Starters" },
      dishes: [
        {
          name: "CAPESANTE",
          price: 26,
          desc: {
            nl: "Sint-jakobsvrucht · Noordzeekrab · Avocado · Granny Smith",
            fr: "Saint-Jacques · Crabe de la mer du Nord · Avocat · Granny Smith",
            en: "Scallop · North Sea crab · Avocado · Granny Smith",
          },
        },
        {
          name: "FEGATO",
          price: 26,
          desc: {
            nl: "Gebakken ganzenlever · Peperkoek · Vijgen",
            fr: "Foie gras poêlé · Pain d'épices · Figues",
            en: "Pan-fried goose liver · Spiced bread · Figs",
          },
        },
        {
          name: "VITELLO TONNATO",
          price: 25,
          desc: {
            nl: "Zacht gegaard kalf · Tonijn · Kappertjes",
            fr: "Veau cuit doucement · Thon · Câpres",
            en: "Slow-cooked veal · Tuna · Capers",
          },
        },
        {
          name: "CARPACCIO DI MANZO CECINA",
          price: 25,
          desc: {
            nl: "Rundscarpaccio · Cecina",
            fr: "Carpaccio de bœuf · Cecina",
            en: "Beef carpaccio · Cecina",
          },
        },
      ],
    },
    {
      heading: "SECONDI",
      title: { nl: "Hoofdgerechten", fr: "Plats principaux", en: "Main courses" },
      dishes: [
        {
          name: "TAGLIATA DI MANZO BBQ",
          price: 44,
          desc: {
            nl: "Rucola · Parmigiano · Pomodori · Patate al rosmarino",
            fr: "Roquette · Parmigiano · Pomodori · Pommes de terre au romarin",
            en: "Rocket · Parmigiano · Pomodori · Rosemary potatoes",
          },
        },
        {
          name: "FAGIANO",
          price: 44,
          perPerson: true,
          desc: {
            nl: "Fazant · Vollegrondswitloof · Knolselder · Pommes Dauphine",
            fr: "Faisan · Chicon de pleine terre · Céleri-rave · Pommes Dauphine",
            en: "Pheasant · Field-grown chicory · Celeriac · Pommes Dauphine",
          },
          note: {
            nl: "Minimaal 2 personen",
            fr: "Minimum 2 personnes",
            en: "Minimum 2 guests",
          },
        },
        {
          name: "ORATA",
          price: 42,
          desc: {
            nl: "Filet van goudbrasem · Bloemkool · Grijze garnalen",
            fr: "Filet de daurade royale · Chou-fleur · Crevettes grises",
            en: "Fillet of gilthead bream · Cauliflower · Grey shrimp",
          },
        },
        {
          name: "RIGATONI",
          price: 38,
          desc: {
            nl: "Rigatoni · Guanciale · Butternut · Pecorino Romano",
            fr: "Rigatoni · Guanciale · Butternut · Pecorino Romano",
            en: "Rigatoni · Guanciale · Butternut squash · Pecorino Romano",
          },
        },
        {
          name: "PASTA ALLE VONGOLE VERACI",
          price: 38,
          desc: {
            nl: "Spaghetti · Venusschelpen · Witte wijn · Peterselie",
            fr: "Spaghetti · Palourdes · Vin blanc · Persil",
            en: "Spaghetti · Clams · White wine · Parsley",
          },
        },
      ],
    },
  ],
};

/**
 * Open vacancies. An empty array is a valid state, the page then shows the
 * "no open position, send us something anyway" variant.
 */
export const jobs = [
  {
    id: "sous-chef",
    slug: "sous-chef",
    /** Drives `datePosted` and `validThrough` in the JobPosting data. */
    postedAt: "2026-12-01",
    validThrough: "2027-03-31",
    title: { nl: "Sous-chef", fr: "Sous-chef", en: "Sous chef" },
    starts: { nl: "Januari 2027", fr: "Janvier 2027", en: "January 2027" },
    contract: {
      nl: "Onbepaalde duur, loondienst",
      fr: "Durée indéterminée, salarié",
      en: "Permanent, salaried",
    },
    hours: {
      nl: "Voltijds · zondag en maandag vast vrij",
      fr: "Temps plein · dimanche et lundi de congé",
      en: "Full-time · Sundays and Mondays off",
    },
    lead: {
      nl: "Wij zoeken een sous-chef die naast Kayes in de keuken staat en mee de kaart schrijft. Een kleine brigade, een menu dat elke zes weken verandert, en gasten die het verschil merken.",
      fr: "Nous recherchons un sous-chef pour travailler aux côtés de Kayes et participer à l'écriture de la carte. Une petite brigade, un menu qui change toutes les six semaines, et des hôtes qui voient la différence.",
      en: "We are looking for a sous chef to work beside Kayes and help write the carte. A small brigade, a menu that changes every six weeks, and guests who notice the difference.",
    },
    tasks: {
      nl: [
        "Mee de dagelijkse mise en place en de service draaien",
        "Zelfstandig een partij beheren tijdens lunch en diner",
        "De keuken leiden wanneer Kayes er niet is",
        "Meedenken over het nieuwe menu, elke zes weken",
        "Leveranciers, voorraad en hygiëne (HACCP) mee opvolgen",
      ],
      fr: [
        "Participer à la mise en place quotidienne et au service",
        "Gérer un poste en autonomie au déjeuner et au dîner",
        "Diriger la cuisine en l'absence de Kayes",
        "Contribuer au nouveau menu, toutes les six semaines",
        "Assurer le suivi des fournisseurs, des stocks et de l'hygiène (HACCP)",
      ],
      en: [
        "Run the daily mise en place and the service alongside the team",
        "Hold your own station independently at lunch and dinner",
        "Lead the kitchen when Kayes is away",
        "Think along on the new menu, every six weeks",
        "Help follow up on suppliers, stock and hygiene (HACCP)",
      ],
    },
    profile: {
      nl: [
        "Minstens drie jaar ervaring in een keuken met verse producten",
        "Vertrouwd met klassieke technieken; affiniteit met de Italiaanse keuken is een plus",
        "Rustig en net onder druk, ook op een volle zaterdag",
        "Nederlands of Frans; Engels is welkom",
        "Woont in of rond Sint-Pieters-Leeuw, of is bereid te pendelen",
      ],
      fr: [
        "Au moins trois ans d'expérience dans une cuisine en produits frais",
        "À l'aise avec les techniques classiques ; une affinité avec la cuisine italienne est un plus",
        "Calme et soigné sous pression, même un samedi complet",
        "Néerlandais ou français ; l'anglais est bienvenu",
        "Habite à Sint-Pieters-Leeuw ou dans les environs, ou prêt à faire la route",
      ],
      en: [
        "At least three years' experience in a fresh-produce kitchen",
        "Comfortable with classic technique; an affinity for Italian cooking is a plus",
        "Calm and tidy under pressure, including on a full Saturday",
        "Dutch or French; English is welcome",
        "Lives in or around Sint-Pieters-Leeuw, or is willing to commute",
      ],
    },
    offer: {
      nl: [
        "Verloning volgens ervaring, bespreekbaar vanaf het eerste gesprek",
        "Zondag en maandag vast vrij, plus vaste sluitingsperiodes",
        "Een keuken waar uw idee op de kaart kan belanden",
        "Maaltijden tijdens de dienst en personeelskorting in de boutique",
        "Een team van vaste mensen dat al jaren samenwerkt",
      ],
      fr: [
        "Rémunération selon l'expérience, discutée dès le premier entretien",
        "Dimanche et lundi de congé fixe, plus des périodes de fermeture fixes",
        "Une cuisine où votre idée peut se retrouver à la carte",
        "Repas pendant le service et réduction personnel en boutique",
        "Une équipe stable qui travaille ensemble depuis des années",
      ],
      en: [
        "Pay according to experience, open for discussion from the first conversation",
        "Sundays and Mondays always off, plus fixed closing periods",
        "A kitchen where your idea can end up on the carte",
        "Meals during service and a staff discount in the boutique",
        "A settled team that has worked together for years",
      ],
    },
  },
];

/**
 * Fallback reviews.
 *
 * The review section asks the Google Places API first (see `src/lib/reviews.js`).
 * These are only rendered when that call has no key configured or fails, so the
 * section never collapses into an empty block. They are real quotes carried over
 * from the previous site.
 */
export const fallbackReviews = [
  {
    author: "Ronny L.",
    rating: 5,
    lang: "nl",
    text: "Het was perfecter dan perfect! Zowel het 5-gangenmenu als de bediening waren top. We hebben een fijne avond gehad.",
  },
  {
    author: "Frank C.",
    rating: 5,
    lang: "nl",
    text: "Alle gasten en zeker ikzelf waren enthousiast over het 4-gangenmenu dat ons werd voorgeschoteld. Een echte smaakervaring, met aangepaste wijnen. Zonder de prima bediening te vergeten.",
  },
  {
    author: "Frank W.",
    rating: 5,
    lang: "fr",
    text: "Bravo à toute l'équipe ! Le service est au top dans une ambiance tamisée et dotée d'une décoration somptueuse. Encore merci pour cette belle soirée passée chez NESTA.",
  },
  {
    author: "Emma",
    rating: 5,
    lang: "nl",
    text: "Absolute aanrader. Zeer lekker, hoogkwalitatief en puur eten. Mooie presentatie, vlotte service. Vriendelijke en goede bediening. Prachtige tuin en terras.",
  },
  {
    author: "Dorothée D.",
    rating: 5,
    lang: "fr",
    text: "Exceptionnel. Tout était parfait : l'ambiance, l'accueil, la qualité et la présentation des plats, les quantités et surtout les saveurs !",
  },
  {
    author: "Francis R.",
    rating: 5,
    lang: "nl",
    text: "Leuk interieur, super vriendelijke ontvangst en bediening, mooie seizoensaangepaste kaart. Dikke duim voor de chef voor de heerlijke schotels. Wij hebben genoten.",
  },
];

/**
 * Shown alongside the fallback list so the rating line is never blank. Read
 * off the live Google listing; refresh it if the fallback is ever in use for
 * long, so the site never quotes a number the listing contradicts.
 */
export const fallbackSummary = { rating: 4.5, count: 295 };

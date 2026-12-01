/**
 * The boutique page: a window display, not a shop.
 *
 * There is deliberately no cart, no stock and no checkout. `showcase` pieces
 * carry an indicative price so a visitor knows roughly what to expect, and
 * `priceFrom` marks the ones sold in several sizes.
 */
export const boutique = {
  image: "/images/brand/boutique.jpg",

  /** Houses carried in store, grouped so the list reads rather than sprawls. */
  brands: [
    "Pascale Naessens",
    "Vincent van Duysen",
    "Bea Mombers",
    "Serax",
    "ONNO",
    "Ottolenghi",
    "Dutchdeluxes",
    "Ezcaray",
    "Andrée Jardin",
    "Addison Ross",
    "Kay Bojesen",
    "Ichendorf",
    "Paveau",
    "Casa Astrid",
    "Humble",
    "Saint of Love",
    "Paju",
  ],

  categories: [
    {
      id: "home",
      title: { nl: "Home & outdoor", fr: "Maison & extérieur", en: "Home & outdoor" },
      items: {
        nl: [
          "Vazen & potten",
          "Spiegels",
          "Kaarsen & huisparfums",
          "Verlichting",
          "Kussens",
          "Tapijten & matten",
          "Meubelen",
          "Outdoor meubelen",
          "Haardvuren",
        ],
        fr: [
          "Vases & pots",
          "Miroirs",
          "Bougies & parfums d'intérieur",
          "Luminaires",
          "Coussins",
          "Tapis & paillassons",
          "Mobilier",
          "Mobilier d'extérieur",
          "Braseros",
        ],
        en: [
          "Vases & pots",
          "Mirrors",
          "Candles & home fragrance",
          "Lighting",
          "Cushions",
          "Rugs & mats",
          "Furniture",
          "Outdoor furniture",
          "Fire pits",
        ],
      },
    },
    {
      id: "kitchen",
      title: { nl: "Keuken & eetkamer", fr: "Cuisine & salle à manger", en: "Kitchen & dining" },
      items: {
        nl: ["Servies", "Glazen", "Keuken- en tafelaccessoires", "Keukentextiel", "Kookgerief"],
        fr: [
          "Vaisselle",
          "Verres",
          "Accessoires de cuisine et de table",
          "Textile de cuisine",
          "Ustensiles",
        ],
        en: [
          "Tableware",
          "Glassware",
          "Kitchen & table accessories",
          "Kitchen textiles",
          "Cookware",
        ],
      },
    },
    {
      id: "lifestyle",
      title: { nl: "Lifestyle", fr: "Lifestyle", en: "Lifestyle" },
      items: {
        nl: ["Lederwaren", "Textiel"],
        fr: ["Maroquinerie", "Textile"],
        en: ["Leather goods", "Textiles"],
      },
    },
    {
      id: "care",
      title: { nl: "Huis & verzorging", fr: "Maison & soin", en: "Home & care" },
      items: {
        nl: ["Borstels", "Zepen", "Hand- en lichaamsverzorging"],
        fr: ["Brosses", "Savons", "Soins des mains et du corps"],
        en: ["Brushes", "Soaps", "Hand & body care"],
      },
    },
    {
      id: "more",
      title: { nl: "En verder", fr: "Et encore", en: "And more" },
      items: {
        nl: [
          "Delicatessen & dranken",
          "Kunst & verzamelobjecten",
          "Boeken & kookboeken",
          "Cadeaubonnen",
        ],
        fr: [
          "Épicerie fine & boissons",
          "Art & objets de collection",
          "Livres & livres de cuisine",
          "Chèques-cadeaux",
        ],
        en: ["Delicatessen & drinks", "Art & collectibles", "Books & cookbooks", "Gift vouchers"],
      },
    },
  ],

  /** A handful of representative pieces, with indicative pricing. */
  showcase: [
    {
      name: "SOL Pure & Terracotta",
      brand: "SOL",
      price: 99,
      priceFrom: true,
      category: { nl: "Vazen & potten", fr: "Vases & pots", en: "Vases & pots" },
    },
    {
      name: "Monkey Medium, Teak & Limba",
      brand: "Kay Bojesen",
      price: 469.95,
      category: { nl: "Kunst & verzamelobjecten", fr: "Art & objets", en: "Art & collectibles" },
    },
    {
      name: "Vase “Shapes”",
      brand: "Serax",
      price: 115,
      priceFrom: true,
      category: { nl: "Vazen & potten", fr: "Vases & pots", en: "Vases & pots" },
    },
    {
      name: "Eclectic Giftset",
      brand: "ONNO",
      price: 125,
      category: { nl: "Kaarsen & huisparfums", fr: "Bougies & parfums", en: "Candles & fragrance" },
    },
    {
      name: "Swirl Bottle",
      brand: "Paveau",
      price: 85,
      category: { nl: "Tafelaccessoires", fr: "Accessoires de table", en: "Table accessories" },
    },
    {
      name: "Salt & Pepper Grinder",
      brand: "Addison Ross",
      price: 41.62,
      priceFrom: true,
      category: { nl: "Tafelaccessoires", fr: "Accessoires de table", en: "Table accessories" },
    },
    {
      name: "Vase “Wind & Fire”",
      brand: "Serax",
      price: 79,
      priceFrom: true,
      category: { nl: "Vazen & potten", fr: "Vases & pots", en: "Vases & pots" },
    },
    {
      name: "Embrace",
      brand: "ONNO",
      price: 165,
      priceFrom: true,
      category: { nl: "Kaarsen & huisparfums", fr: "Bougies & parfums", en: "Candles & fragrance" },
    },
  ],
};

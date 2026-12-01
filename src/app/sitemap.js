import { locales, localeTags } from "@/i18n/config";
import { allRoutes } from "@/lib/nav";
import { site } from "@/lib/site";

/** Priority by route: booking and the menu matter most to the business. */
const PRIORITY = {
  "/": 1,
  "/reserveren": 0.95,
  "/menu": 0.9,
  "/a-la-carte": 0.85,
  "/christmas": 0.85,
  "/evenementen": 0.8,
  "/boutique": 0.75,
  "/jobs": 0.6,
  "/contact": 0.7,
};

export default function sitemap() {
  const now = new Date();

  return allRoutes().flatMap((route) =>
    locales.map((locale) => ({
      url: `${site.url}/${locale}${route === "/" ? "" : route}`,
      lastModified: now,
      changeFrequency: route === "/menu" || route === "/a-la-carte" ? "monthly" : "yearly",
      priority: PRIORITY[route] ?? 0.5,
      alternates: {
        languages: Object.fromEntries(
          locales.map((code) => [
            localeTags[code],
            `${site.url}/${code}${route === "/" ? "" : route}`,
          ]),
        ),
      },
    })),
  );
}

import { christmas } from "@/content/christmas";
import { jobs } from "@/content/jobs";

/**
 * The header navigation, derived from the content rather than hand-maintained.
 *
 * Kept deliberately short. "A la carte" is not here: it is reached from the
 * menu page itself, through a switch between the two, because that choice only
 * matters once a guest is already looking at the food. The page still exists at
 * its own URL and is still in the sitemap.
 *
 * Two further entries are conditional, so the header shrinks on its own instead
 * of listing pages that have nothing behind them:
 *
 *   - Christmas appears only while that campaign is switched on in
 *     `content/christmas.js`, and disappears again in January.
 *   - Jobs appears only while there is an open vacancy in `content/jobs.js`.
 *
 * Both pages return a 404 when their condition is false (see the pages
 * themselves), so a stale link cannot lead to an empty page, and both drop out
 * of the sitemap at the same time via `allRoutes()`. In the ordinary state,
 * with no campaign and no vacancy, the header is five items.
 *
 * Slugs are identical in all three languages, only the label is translated,
 * which keeps a URL shareable across a multilingual table.
 */
export function navItems() {
  return [
    { key: "menu", href: "/menu" },
    ...(christmas.active ? [{ key: "christmas", href: "/christmas", highlight: true }] : []),
    { key: "events", href: "/evenementen" },
    { key: "boutique", href: "/boutique" },
    ...(hasOpenJobs() ? [{ key: "jobs", href: "/jobs" }] : []),
    { key: "contact", href: "/contact" },
  ];
}

/** Single source of truth for "are we hiring", used by the nav, the page and the sitemap. */
export function hasOpenJobs() {
  return jobs.length > 0;
}

/**
 * Every public route, for the sitemap.
 *
 * Built from the same conditions as the navigation, so a page that 404s is
 * never advertised to a search engine.
 */
export function allRoutes() {
  return [
    "/",
    ...navItems().map((item) => item.href),
    "/a-la-carte",
    // Each open vacancy has its own page, and that is the one worth indexing.
    ...jobs.map((job) => `/jobs/${job.slug}`),
    "/reserveren",
  ];
}

export const RESERVE_HREF = "/reserveren";

# Content

Everything in this folder is **editable content**, not code. Changing a dish, a
price or a date means editing one of these files and redeploying, no component
needs to be touched.

| File             | What it holds                                   | How often it changes |
| ---------------- | ----------------------------------------------- | -------------------- |
| `menu.js`        | The seasonal set menu + lunch menu              | every 6 weeks        |
| `carte.js`       | The à la carte list                             | every 6 weeks        |
| `christmas.js`   | The Christmas take-out / lunch-in campaign page | once a year          |
| `events.js`      | Upcoming events on the events page              | ad hoc               |
| `jobs.js`        | Open vacancies                                  | ad hoc               |
| `boutique.js`    | Boutique categories and brands                  | ad hoc               |
| `reviews.js`     | Fallback reviews, used only if Google is unreachable | rarely          |

## Writing a dish

Dish *names* are Italian and stay the same in every language. Only the
description is translated:

```js
{
  name: "CAPESANTE",
  desc: {
    nl: "Sint-jakobsvrucht · Noordzeekrab · Avocado · Granny Smith",
    fr: "Saint-Jacques · Crabe de la mer du Nord · Avocat · Granny Smith",
    en: "Scallop · North Sea crab · Avocado · Granny Smith",
  },
}
```

Use `·` (middle dot) to separate ingredients, that separator is what gives the
menu its typographic rhythm, and the components rely on it for nothing else.

## Taking a campaign page offline

`christmas.js` exports `active`. Set it to `false` and the page starts returning
a 404 and drops out of the navigation and the sitemap automatically.

## Vacancies

`jobs.js` drives three things at once: the `/jobs` overview, a detail page per
vacancy at `/jobs/<slug>`, and the `JobPosting` structured data that lets a
posting surface in Google Jobs.

Each vacancy needs a `slug` (it becomes the URL), plus `postedAt` and
`validThrough` as plain `YYYY-MM-DD` dates. Those two feed the structured data;
without them the posting would be stamped with the build date and look freshly
posted on every deploy.

An empty array is a valid state. `/jobs` then returns 404, the header entry
disappears, and both the overview and the detail pages leave the sitemap.

## The boutique holds no prices

`boutique.js` lists categories and brands, and deliberately no products with
prices. The page exists to say what is in the store; a price list invites
exactly the online order the page has just explained is not possible.

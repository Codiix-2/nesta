import { getDictionary } from "@/i18n";
import { localeTags, locales } from "@/i18n/config";
import { site } from "./site";

/**
 * Builds a page's metadata, including the full set of `hreflang` alternates.
 *
 * Every page calls this rather than hand-writing its own `openGraph` block, so
 * the canonical/alternate matrix cannot drift between pages, the single most
 * common SEO defect on multilingual sites.
 */
export async function buildMetadata({ locale, pageKey, path = "", image }) {
  const dict = await getDictionary(locale);
  const meta = dict.meta[pageKey] ?? dict.meta.home;
  const url = `${site.url}/${locale}${path}`;

  const languages = Object.fromEntries([
    ...locales.map((code) => [localeTags[code], `${site.url}/${code}${path}`]),
    ["x-default", `${site.url}/nl${path}`],
  ]);

  return {
    title: meta.title,
    description: meta.description,
    metadataBase: new URL(site.url),
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: localeTags[locale].replace("-", "_"),
      title: meta.title,
      description: meta.description,
      url,
      images: [
        {
          url: image ?? "/images/brand/social-preview.jpg",
          width: 1200,
          height: 630,
          alt: site.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [image ?? "/images/brand/social-preview.jpg"],
    },
    robots: { index: true, follow: true },
  };
}

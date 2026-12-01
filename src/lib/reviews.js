import { fallbackReviews, fallbackSummary } from "@/content/reviews";
import { site } from "./site";

/**
 * Google reviews.
 *
 * Reads the Places API (New) `places/{id}` endpoint server-side, so the API key
 * never reaches the browser, and caches the answer for six hours, reviews move
 * slowly and the quota is small.
 *
 * If no key is configured, or Google answers with anything unexpected, the real
 * quotes in `content/reviews.js` are served instead. The section therefore
 * renders identically whether or not the integration is live, which means the
 * site can ship before the API key exists.
 *
 * Required env:
 *   GOOGLE_PLACES_API_KEY        server-side key, Places API (New) enabled
 *   NEXT_PUBLIC_GOOGLE_PLACE_ID  the place id for NESTA
 */
const ENDPOINT = "https://places.googleapis.com/v1/places";
const FIELDS = "rating,userRatingCount,googleMapsUri,reviews";
const REVALIDATE = 60 * 60 * 6;

function normalise(review) {
  const text = review.originalText?.text ?? review.text?.text ?? "";
  return {
    author: review.authorAttribution?.displayName ?? "Google",
    avatar: review.authorAttribution?.photoUri ?? null,
    profile: review.authorAttribution?.uri ?? null,
    rating: review.rating ?? 5,
    text: text.trim(),
    lang: review.originalText?.languageCode ?? review.text?.languageCode ?? null,
    publishedAt: review.publishTime ?? null,
    relative: review.relativePublishTimeDescription ?? null,
  };
}

export async function getGoogleReviews({ limit = 6 } = {}) {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = site.google.placeId;

  if (!key || !placeId) {
    return { source: "fallback", ...fallbackSummary, reviews: fallbackReviews.slice(0, limit) };
  }

  try {
    const response = await fetch(`${ENDPOINT}/${encodeURIComponent(placeId)}?languageCode=nl`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": FIELDS },
      next: { revalidate: REVALIDATE, tags: ["google-reviews"] },
    });

    if (!response.ok) throw new Error(`Places API responded ${response.status}`);

    const data = await response.json();
    const reviews = (data.reviews ?? [])
      .map(normalise)
      // A five-star rating with no words written is not a testimonial.
      .filter((review) => review.text.length > 40)
      .slice(0, limit);

    if (reviews.length === 0) throw new Error("Places API returned no usable reviews");

    return {
      source: "google",
      rating: data.rating ?? fallbackSummary.rating,
      count: data.userRatingCount ?? fallbackSummary.count,
      mapsUri: data.googleMapsUri ?? null,
      reviews,
    };
  } catch (error) {
    // A failing third party must never take a page down with it.
    console.warn("[reviews] falling back to local quotes:", error.message);
    return { source: "fallback", ...fallbackSummary, reviews: fallbackReviews.slice(0, limit) };
  }
}

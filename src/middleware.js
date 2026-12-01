import { NextResponse } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

/**
 * Locale routing.
 *
 * Every page lives under `/nl`, `/fr` or `/en`. A request without a locale is
 * redirected to the visitor's best match from `Accept-Language`, falling back to
 * Dutch, the language the restaurant and most of its guests actually use.
 *
 * A previously chosen locale is remembered in a cookie so a returning visitor
 * who browsed in French is not dragged back to Dutch.
 */
const PUBLIC_FILE = /\.(?:ico|png|jpe?g|avif|webp|svg|txt|xml|json|webmanifest|woff2?)$/i;

function preferredLocale(request) {
  const cookie = request.cookies.get("NEXT_LOCALE")?.value;
  if (cookie && locales.includes(cookie)) return cookie;

  const header = request.headers.get("accept-language");
  if (!header) return defaultLocale;

  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag } of ranked) {
    const base = tag.split("-")[0];
    if (locales.includes(base)) return base;
  }
  return defaultLocale;
}

export function middleware(request) {
  const { pathname, search } = request.nextUrl;

  if (pathname.startsWith("/api") || pathname.startsWith("/_next") || PUBLIC_FILE.test(pathname)) {
    return NextResponse.next();
  }

  const first = pathname.split("/")[1];
  if (locales.includes(first)) {
    // Remember the locale the visitor is actually reading.
    const response = NextResponse.next();
    if (request.cookies.get("NEXT_LOCALE")?.value !== first) {
      response.cookies.set("NEXT_LOCALE", first, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
    }
    return response;
  }

  const locale = preferredLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};

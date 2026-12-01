import Link from "next/link";
import Icon from "@/components/Icon";
import { getDictionary, localePath } from "@/i18n";
import { defaultLocale } from "@/i18n/config";
import { navItems, RESERVE_HREF } from "@/lib/nav";

/**
 * A 404 inside a locale segment. Next does not pass `params` to `not-found`,
 * so this falls back to the default locale, acceptable for the one page a
 * visitor should never reach.
 */
export default async function NotFound() {
  const locale = defaultLocale;
  const dict = await getDictionary(locale);

  return (
    <section className="flex min-h-[70svh] items-center">
      <div className="shell shell-narrow py-24 text-center">
        <p className="eyebrow">404</p>
        <h1 className="display-lg text-ink mt-4">{dict.notFound.title}</h1>
        <span className="rule-gold mx-auto mt-6 block" />
        <p className="lede mx-auto mt-5 max-w-md">{dict.notFound.body}</p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={localePath(locale, "/")} className="btn btn-gold">
            {dict.common.backHome}
          </Link>
          <Link href={localePath(locale, RESERVE_HREF)} className="btn btn-outline">
            {dict.nav.reserve}
          </Link>
        </div>

        <nav
          aria-label={dict.footer.navTitle}
          className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2"
        >
          {navItems().map((item) => (
            <Link
              key={item.key}
              href={localePath(locale, item.href)}
              className="text-slate hover:text-gold-deep text-xs tracking-[0.16em] uppercase transition-colors"
            >
              {dict.nav[item.key]}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

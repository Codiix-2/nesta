import Link from "next/link";
import { localePath } from "@/i18n";

/**
 * Switch between the set menu and the a la carte page.
 *
 * "A la carte" used to be its own header entry, which made the navigation one
 * item longer for a choice that only matters once a guest is already looking at
 * the food. Both pages still exist, at their own URLs, for the sake of direct
 * links and of searches for "a la carte"; they are simply reached from each
 * other rather than from the bar.
 *
 * Two links rather than a tablist: these are separate documents, so a real
 * navigation with `aria-current` is the honest markup, and it keeps working
 * without JavaScript.
 */
export default function MenuPageSwitch({ locale, dict, current }) {
  const pages = [
    { key: "menu", href: "/menu", label: dict.nav.menu },
    { key: "carte", href: "/a-la-carte", label: dict.nav.carte },
  ];

  return (
    <nav
      aria-label={dict.home.menuSwitchLabel}
      className="border-sand mx-auto flex max-w-md border-b"
    >
      {pages.map((page) => {
        const active = page.key === current;
        return (
          <Link
            key={page.key}
            href={localePath(locale, page.href)}
            aria-current={active ? "page" : undefined}
            className={`-mb-px flex-1 border-b-2 px-4 py-4 text-center text-[0.6875rem] font-bold tracking-[0.24em] uppercase transition-colors duration-300 ${
              active
                ? "border-gold text-gold-deep"
                : "text-slate hover:text-charcoal border-transparent"
            }`}
          >
            {page.label}
          </Link>
        );
      })}
    </nav>
  );
}

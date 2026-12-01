"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { localeShort, localeNames, locales } from "@/i18n/config";

/**
 * Swaps the locale segment of the current path, so switching language keeps the
 * visitor on the page they were reading rather than dropping them on the home
 * page, the single most common annoyance with multilingual restaurant sites.
 */
function swapLocale(pathname, next) {
  const segments = (pathname || "/").split("/").filter(Boolean);
  if (locales.includes(segments[0])) segments[0] = next;
  else segments.unshift(next);
  return `/${segments.join("/")}`;
}

export default function LanguageSwitcher({ locale, label, tone = "light" }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  const query = searchParams?.toString();
  const suffix = query ? `?${query}` : "";

  useEffect(() => {
    if (!open) return;
    const onPointer = (event) => {
      if (!wrapRef.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const dark = tone === "dark";

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={label}
        className={`flex min-h-11 items-center gap-1.5 px-2 text-[0.6875rem] font-bold tracking-[0.18em] uppercase transition-colors duration-300 ${
          dark ? "text-bone/80 hover:text-gold" : "text-slate hover:text-gold-deep"
        }`}
      >
        <Icon name="globe" size={16} />
        {localeShort[locale]}
        <Icon
          name="chevronDown"
          size={14}
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open ? (
        <ul
          role="menu"
          className="border-sand absolute top-full right-0 z-50 mt-1 min-w-44 border bg-white py-1 shadow-[var(--shadow-lift)]"
        >
          {locales.map((code) => (
            <li key={code} role="none">
              <Link
                role="menuitem"
                href={`${swapLocale(pathname, code)}${suffix}`}
                hrefLang={code}
                onClick={() => setOpen(false)}
                className={`hover:bg-bone flex items-center justify-between gap-4 px-4 py-2.5 text-sm transition-colors duration-200 ${
                  code === locale ? "text-gold-deep" : "text-charcoal"
                }`}
              >
                {localeNames[code]}
                {code === locale ? <Icon name="check" size={15} /> : null}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

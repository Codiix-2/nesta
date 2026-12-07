"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import Icon from "./Icon";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import { localePath } from "@/i18n";
import { RESERVE_HREF } from "@/lib/nav";
import { site } from "@/lib/site";

/**
 * The header.
 *
 * Two states: transparent over the home hero, and solid white once scrolled (or
 * on every other page, which has no hero behind it).
 *
 * Solid means opaque white, not a translucent wash. At 85% over paper the bone
 * page headers scrolling underneath tinted the bar grey, so it never read as
 * the clean white it was meant to be.
 *
 * The reservation button is the one element present in both states and at every
 * width, on mobile it sits in the bar itself rather than inside the drawer,
 * because booking a table is what nine out of ten visitors came to do and it
 * should never be two taps away.
 */
export default function Header({ locale, dict, nav }) {
  const pathname = usePathname();
  // Only the home page has a full-bleed hero for the bar to float over.
  const overlay = pathname === localePath(locale, "/");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Lock the page behind the open drawer without losing scroll position.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = !overlay || scrolled;
  const isActive = (href) => pathname === localePath(locale, href);

  return (
    <>
      <a
        href="#main"
        className="focus-visible:bg-ink focus-visible:text-cream sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-[100] focus-visible:px-4 focus-visible:py-2 focus-visible:text-xs focus-visible:tracking-[0.2em] focus-visible:uppercase"
      >
        {dict.nav.skipToContent}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${
          solid ? "border-sand/70 border-b bg-white" : "border-b border-white/10 bg-transparent"
        }`}
      >
        <div className="shell flex h-[var(--header-h)] items-center justify-between gap-3">
          <Logo locale={locale} height={solid ? 42 : 48} onLight={solid} />

          {/* Desktop navigation */}
          <nav aria-label={dict.nav.menu} className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.key}
                  href={localePath(locale, item.href)}
                  aria-current={active ? "page" : undefined}
                  className={`after:bg-gold relative px-3 py-2 text-[0.6875rem] font-bold tracking-[0.2em] uppercase transition-colors duration-300 after:absolute after:inset-x-3 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:transition-transform after:duration-500 hover:after:scale-x-100 ${
                    solid ? "text-charcoal hover:text-gold-deep" : "text-white/90 hover:text-white"
                  } ${active ? "after:scale-x-100" : ""} ${
                    item.highlight ? (solid ? "text-gold-deep" : "text-gold-pale") : ""
                  }`}
                >
                  {dict.nav[item.key]}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <a
              href={site.phone.href}
              aria-label={`${dict.common.callUs} ${site.phone.display}`}
              className={`hidden min-h-11 items-center gap-2 px-2 text-xs tracking-wide transition-colors duration-300 xl:flex ${
                solid ? "text-slate hover:text-gold-deep" : "text-white/85 hover:text-white"
              }`}
            >
              <Icon name="phone" size={16} />
              {site.phone.display}
            </a>

            <Suspense fallback={null}>
              <LanguageSwitcher
                locale={locale}
                label={dict.nav.language}
                tone={solid ? "light" : "dark"}
              />
            </Suspense>

            {/* The one CTA that never moves and never hides. */}
            <Link
              href={localePath(locale, RESERVE_HREF)}
              className="btn btn-gold min-h-11 px-4 py-2.5 text-[0.625rem] sm:px-6 sm:text-[0.6875rem]"
            >
              {dict.nav.reserve}
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={dict.nav.openMenu}
              aria-expanded={open}
              className={`-mr-2 flex size-11 items-center justify-center lg:hidden ${
                solid ? "text-charcoal" : "text-white"
              }`}
            >
              <Icon name="menu" size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label={dict.nav.closeMenu}
          onClick={() => setOpen(false)}
          className={`bg-ink/60 absolute inset-0 backdrop-blur-sm transition-opacity duration-400 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          role="dialog"
          aria-modal={open ? "true" : undefined}
          aria-label={dict.nav.menu}
          className={`bg-ink absolute inset-y-0 right-0 flex w-full max-w-sm flex-col transition-transform duration-500 ease-[var(--ease-luxe)] ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between px-5">
            <Logo locale={locale} height={38} />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={dict.nav.closeMenu}
              className="text-bone -mr-2 flex size-11 items-center justify-center"
            >
              <Icon name="close" size={22} />
            </button>
          </div>

          <nav
            aria-label={dict.nav.menu}
            className="flex-1 overflow-y-auto overscroll-contain px-5 pb-8"
          >
            <ul className="divide-y divide-white/8 border-y border-white/8">
              {[{ key: "home", href: "/" }, ...nav].map((item) => (
                <li key={item.key}>
                  <Link
                    href={localePath(locale, item.href)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`font-display flex items-center justify-between gap-4 py-4 text-2xl transition-colors duration-300 ${
                      isActive(item.href) ? "text-gold" : "text-bone hover:text-gold"
                    }`}
                  >
                    {dict.nav[item.key]}
                    <Icon name="arrowRight" size={18} className="opacity-40" />
                  </Link>
                </li>
              ))}
            </ul>

            <Link href={localePath(locale, RESERVE_HREF)} className="btn btn-gold mt-8 w-full">
              {dict.nav.reserve}
            </Link>

            <div className="text-sand/70 mt-8 space-y-1 text-sm">
              <a
                href={site.phone.href}
                className="hover:text-gold flex min-h-11 items-center gap-3 transition-colors"
              >
                <Icon name="phone" size={16} className="text-gold" />
                {site.phone.display}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="hover:text-gold flex min-h-11 items-center gap-3 transition-colors"
              >
                <Icon name="mail" size={16} className="text-gold" />
                {site.email}
              </a>
            </div>

            <div className="mt-6 flex gap-2">
              {site.socials.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="text-bone/70 hover:border-gold hover:text-gold flex size-11 items-center justify-center border border-white/15 transition-colors duration-300"
                >
                  <Icon
                    name={social.key}
                    size={18}
                    filled={social.key !== "instagram"}
                    strokeWidth={1.4}
                  />
                </a>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}

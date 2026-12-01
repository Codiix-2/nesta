"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import Icon from "./Icon";
import MenuFormulas from "./MenuFormulas";
import { carte } from "@/content/carte";
import { menu } from "@/content/menu";
import { localePath } from "@/i18n";
import { pick, price } from "@/lib/format";
import { RESERVE_HREF } from "@/lib/nav";

/**
 * The set menu and the a la carte list, on one panel, switched in place.
 *
 * A guest deciding where to eat wants to compare the two, and sending them to
 * two separate pages to do it loses most of them. Used on the home page as a
 * teaser and on `/menu` as the page's own content, where `showFullLink` is off
 * because the link would point at the page the visitor is already reading. Both are in the markup from
 * the start, so switching is instant and the hidden panel is still in the HTML
 * for search engines; `hidden` on the inactive panel keeps it out of the
 * accessibility tree and out of tab order.
 *
 * Proper tab semantics, so it works from the keyboard: arrow keys move between
 * tabs, Home and End jump to the ends, and focus follows selection, which is
 * the expected behaviour for a tablist whose panels are already loaded.
 */
function Dots() {
  return (
    <div className="text-gold/55 my-5 flex justify-center gap-2" aria-hidden="true">
      <span>·</span>
      <span>·</span>
      <span>·</span>
    </div>
  );
}

function SetMenu({ locale, dict }) {
  return (
    <div>
      <p className="font-display text-gold-deep text-center text-lg tracking-[0.22em]">
        {menu.opener.name}
      </p>
      <Dots />

      <ol className="space-y-6">
        {menu.courses.map((course, index) => (
          <li key={course.name}>
            <h3 className="font-display text-ink text-center text-xl tracking-[0.12em] sm:text-2xl">
              {course.name}
            </h3>
            <p className="text-slate mx-auto mt-2 max-w-md text-center text-sm leading-relaxed">
              {pick(course.desc, locale)}
            </p>
            {index < menu.courses.length - 1 ? <Dots /> : null}
          </li>
        ))}
      </ol>

      <MenuFormulas locale={locale} dict={dict} className="border-gold/30 mt-14 border-t pt-10" />
    </div>
  );
}

function Carte({ locale, dict }) {
  return (
    <div className="space-y-10">
      {carte.sections.map((section) => (
        <section key={section.heading}>
          <header className="border-gold/30 mb-5 flex items-baseline justify-between gap-4 border-b pb-3">
            <h3 className="font-display text-ink text-xl tracking-[0.14em]">{section.heading}</h3>
            <p className="text-gold-deep text-[0.5625rem] tracking-[0.24em] uppercase">
              {pick(section.title, locale)}
            </p>
          </header>

          <ul className="divide-sand/50 divide-y">
            {section.dishes.map((dish) => (
              <li key={dish.name} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <h4 className="font-display text-ink text-base tracking-[0.06em] sm:text-lg">
                    {dish.name}
                  </h4>
                  <span aria-hidden="true" className="leader hidden sm:block" />
                  <p className="text-gold-deep">
                    {price(dish.price, locale)}
                    {dish.perPerson ? (
                      <span className="text-slate/70 ml-1 text-[0.6875rem]">
                        {dict.common.perPerson}
                      </span>
                    ) : null}
                  </p>
                </div>
                <p className="text-slate mt-1 text-sm leading-relaxed">{pick(dish.desc, locale)}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="text-gold-deep text-center text-[0.6875rem] tracking-[0.16em] uppercase">
        {dict.carte.note}
      </p>
    </div>
  );
}

export default function MenuSwitch({ locale, dict, showFullLink = true }) {
  const [active, setActive] = useState("menu");
  const tabsRef = useRef([]);
  const id = useId();

  const tabs = [
    { key: "menu", label: dict.nav.menu, href: "/menu" },
    { key: "carte", label: dict.nav.carte, href: "/menu" },
  ];

  function onKeyDown(event) {
    const index = tabs.findIndex((tab) => tab.key === active);
    let next = null;

    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;

    event.preventDefault();
    setActive(tabs[next].key);
    tabsRef.current[next]?.focus();
  }

  const current = tabs.find((tab) => tab.key === active);

  return (
    <div>
      {/* The switch itself: two labels sharing one gold underline. */}
      <div
        role="tablist"
        aria-label={dict.home.menuSwitchLabel}
        onKeyDown={onKeyDown}
        className="border-sand mx-auto flex max-w-md border-b"
      >
        {tabs.map((tab, index) => {
          const selected = tab.key === active;
          return (
            <button
              key={tab.key}
              ref={(node) => {
                tabsRef.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${tab.key}`}
              aria-selected={selected}
              aria-controls={`${id}-panel-${tab.key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.key)}
              className={`-mb-px flex-1 border-b-2 px-4 py-4 text-[0.6875rem] font-bold tracking-[0.24em] uppercase transition-colors duration-300 ${
                selected
                  ? "border-gold text-gold-deep"
                  : "text-slate hover:text-charcoal border-transparent"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-10">
        {tabs.map((tab) => (
          <div
            key={tab.key}
            role="tabpanel"
            id={`${id}-panel-${tab.key}`}
            aria-labelledby={`${id}-tab-${tab.key}`}
            tabIndex={0}
            hidden={tab.key !== active}
          >
            {tab.key === "menu" ? (
              <SetMenu locale={locale} dict={dict} />
            ) : (
              <Carte locale={locale} dict={dict} />
            )}
          </div>
        ))}
      </div>

      {/* Lunch: a single formula, so it sits as a line under the two menus
          rather than claiming a tab or a section of its own. */}
      <div className="border-sand/70 mt-12 flex flex-col gap-4 border-t pt-8 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
        <div>
          <h3 className="font-display text-ink text-xl">{dict.menu.lunchTitle}</h3>
          <p className="text-slate mt-1.5 max-w-md text-sm leading-relaxed">
            {dict.menu.lunchBody}
          </p>
        </div>
        <p className="shrink-0 sm:text-right">
          <span className="font-display text-gold-deep text-3xl">
            {price(menu.lunch.price, locale)}
          </span>
          <span className="text-slate mt-1 block text-[0.5625rem] tracking-[0.22em] uppercase">
            {dict.common.perPerson} · {menu.lunch.courses} {dict.menu.courses}
          </span>
        </p>
      </div>

      <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link href={localePath(locale, RESERVE_HREF)} className="btn btn-gold">
          {dict.common.reserveTable}
          <Icon name="arrowRight" size={15} />
        </Link>
        {showFullLink ? (
          <Link href={localePath(locale, current.href)} className="btn btn-outline">
            {dict.home.menuSwitchFull}
          </Link>
        ) : null}
      </div>

      <p className="text-slate/75 mt-8 text-center text-xs leading-relaxed">
        {dict.common.allergens}
      </p>
    </div>
  );
}

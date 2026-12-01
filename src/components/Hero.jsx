import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { localePath } from "@/i18n";
import { RESERVE_HREF } from "@/lib/nav";

/**
 * The home hero.
 *
 * The photograph is the dining room, not a plate: the room, warm wood, the
 * garden through the glass, tables already set, is what the restaurant sells
 * first, and it is the shot the house itself leads with. The plates get their
 * own gallery further down.
 *
 * The type is held back on purpose: the line is set modestly and centred, the
 * way the house itself sets it, and the photograph does the work.
 *
 * The accolades are deliberately not here, they are stated in the footer.
 * A Michelin line under the buttons read as clutter on the one screen that
 * should feel calm, and it fell outside the vignette onto a bright tablecloth.
 *
 * Height is 72svh, floored at 30rem and capped at 52rem, rather than filling
 * the viewport. A full screen is oppressive on a large monitor and pushes
 * every reason to book below the fold; a flat rem height turns into a thin
 * letterbox on the same monitor. This scales, and always leaves the top of
 * the next section showing, which is what tells a visitor to scroll.
 *
 * `svh` rather than `vh`: on iOS the latter is measured against the collapsed
 * browser chrome, which pushes the CTAs under the address bar on first paint ,
 * exactly the visitors we least want to lose.
 */
export default function Hero({ locale, dict }) {
  return (
    <section className="bg-ink relative flex min-h-[32rem] flex-col overflow-hidden [block-size:clamp(30rem,72svh,52rem)]">
      <Image
        src="/images/brand/restaurant-zaal.jpg"
        alt=""
        fill
        priority
        fetchPriority="high"
        quality={82}
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Readability without flattening the room.
          A light overall tint, a top band for the white wordmark, and, the
          part that does the real work, a soft vignette centred on the text.
          Darkening the whole photograph enough to carry 11px tracked caps
          would kill the daylight and the garden, which is the whole point of
          this shot. */}
      <div aria-hidden="true" className="bg-ink/40 absolute inset-0" />
      <div
        aria-hidden="true"
        className="from-ink/70 absolute inset-x-0 top-0 h-44 bg-gradient-to-b to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 58% at 50% 50%, rgb(26 24 23 / 0.82) 0%, rgb(26 24 23 / 0.62) 42%, rgb(26 24 23 / 0.25) 70%, transparent 85%)",
        }}
      />
      <div
        aria-hidden="true"
        className="from-ink/60 absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t to-transparent"
      />

      <div className="shell relative z-10 flex flex-1 flex-col items-center justify-center pt-[calc(var(--header-h)+3rem)] pb-20 text-center sm:pb-24">
        <div className="animate-rise flex max-w-3xl flex-col items-center">
          <h1 className="font-display text-[clamp(2.25rem,7vw,4rem)] leading-[1.06] tracking-[0.16em] text-white uppercase sm:tracking-[0.22em]">
            {dict.home.heroEyebrow}
          </h1>

          <span className="bg-gold mt-7 block h-px w-16" />

          <p className="font-display mt-7 max-w-2xl text-[clamp(1.1875rem,2.4vw,1.625rem)] leading-snug text-balance text-white">
            {dict.home.heroTitle.replace("\n", " ")}
          </p>

          <div className="mt-11 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
            <Link href={localePath(locale, RESERVE_HREF)} className="btn btn-gold w-full sm:w-auto">
              {dict.home.heroCtaReserve}
              <Icon name="arrowRight" size={15} />
            </Link>
            <Link href={localePath(locale, "/menu")} className="btn btn-ghost w-full sm:w-auto">
              {dict.home.heroCtaMenu}
            </Link>
          </div>
        </div>
      </div>

      {/* Hairline that carries the gold through to the section below. */}
      <div className="via-gold/55 absolute inset-x-0 bottom-0 z-10 h-px bg-gradient-to-r from-transparent to-transparent" />
    </section>
  );
}

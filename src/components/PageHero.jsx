import Image from "next/image";

/**
 * The compact photographic banner that opens every inner page.
 *
 * Shorter than the home hero on purpose: these pages exist to be read, so the
 * picture sets the tone and then gets out of the way.
 */
export default function PageHero({ image, eyebrow, title, lede, children, priority = false }) {
  return (
    <section className="bg-ink relative flex min-h-[26rem] flex-col justify-end overflow-hidden sm:min-h-[32rem]">
      {image ? (
        <>
          <Image
            src={image}
            alt=""
            fill
            priority={priority}
            fetchPriority={priority ? "high" : "auto"}
            sizes="100vw"
            quality={80}
            className="object-cover object-center"
          />
          <div className="scrim-bottom absolute inset-0" />
          {/* These banners are shorter than the home hero, so the gold eyebrow
              can land on a bright part of the plate. A flat wash underneath the
              gradient keeps it legible whatever the photograph does. */}
          <div aria-hidden="true" className="bg-ink/25 absolute inset-0" />
          <div
            aria-hidden="true"
            className="from-ink/55 absolute inset-x-0 top-0 h-36 bg-gradient-to-b to-transparent"
          />
        </>
      ) : null}

      <div className="shell relative z-10 pt-[calc(var(--header-h)+3rem)] pb-12 sm:pb-16">
        <div className="animate-rise max-w-3xl">
          {/* Pale gold rather than the brand gold: at 11px over a photograph the
              darker tone does not hold up. */}
          {eyebrow ? <p className="eyebrow text-gold-pale">{eyebrow}</p> : null}
          <h1 className="display-xl mt-4 text-white">{title}</h1>
          <span className="rule-gold mt-6 block" />
          {lede ? <p className="lede mt-5 max-w-2xl text-white/80">{lede}</p> : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}

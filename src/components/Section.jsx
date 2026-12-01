import Reveal from "./Reveal";

/**
 * Section heading block: eyebrow, hairline, title, lede. Used on every page so
 * the vertical rhythm between a heading and its body is set in exactly one
 * place.
 */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  tone = "light",
  as: Heading = "h2",
  size = "display-lg",
  className = "",
}) {
  const centred = align === "center";
  const dark = tone === "dark";

  return (
    <Reveal
      className={`flex flex-col gap-4 ${centred ? "items-center text-center" : "items-start"} ${className}`}
    >
      {eyebrow ? <p className={`eyebrow ${dark ? "eyebrow-on-dark" : ""}`}>{eyebrow}</p> : null}
      <Heading className={`${size} ${dark ? "text-bone" : "text-ink"}`}>{title}</Heading>
      <span className={centred ? "rule-gold-mark" : "rule-gold"} />
      {lede ? (
        <p className={`lede max-w-2xl ${dark ? "text-sand/85" : ""} ${centred ? "mx-auto" : ""}`}>
          {lede}
        </p>
      ) : null}
    </Reveal>
  );
}

/** A page's opening block: short, typographic, no photograph. */
export function PageHeader({ eyebrow, title, lede, children }) {
  return (
    <header className="border-sand/60 bg-bone border-b pt-[calc(var(--header-h)+2.5rem)] pb-12 sm:pb-16">
      <div className="shell">
        <SectionHeading eyebrow={eyebrow} title={title} lede={lede} as="h1" size="display-xl" />
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </header>
  );
}

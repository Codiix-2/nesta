import Image from "next/image";

/**
 * A photograph with an offset gold frame behind it.
 *
 * This is the one decorative motif the site allows itself, and it is used
 * deliberately rather than everywhere: on the portraits and the set pieces that
 * are meant to stop you, never on a thumbnail or a grid tile, where a dozen
 * repeated frames would turn into noise.
 *
 * The frame is drawn on a pseudo-element behind the image rather than as a
 * border on the image itself, so it can sit outside the picture without
 * affecting layout, and it is hidden on narrow screens where a 1rem offset
 * eats into the side gutter.
 */
export default function Framed({
  src,
  alt = "",
  aspect = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 45vw, 100vw",
  offset = "lg",
  priority = false,
  className = "",
}) {
  const offsets = {
    sm: "sm:-bottom-3 sm:-right-3",
    lg: "sm:-bottom-5 sm:-right-5",
    xl: "sm:-bottom-7 sm:-right-7",
  };

  return (
    <div className={`relative ${className}`}>
      <div className={`relative overflow-hidden ${aspect}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          loading={priority ? undefined : "lazy"}
          sizes={sizes}
          className="object-cover"
        />
      </div>

      <div
        aria-hidden="true"
        className={`border-gold/55 pointer-events-none absolute hidden h-full w-full border sm:block ${offsets[offset]}`}
      />
    </div>
  );
}

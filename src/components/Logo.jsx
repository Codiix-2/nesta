import Image from "next/image";
import Link from "next/link";
import { localePath } from "@/i18n";

/** Trimmed master dimensions, so the box always matches the mark's proportions. */
const RATIO = 1114 / 721;

/**
 * The wordmark.
 *
 * Two assets rather than one asset and a filter. The master is white and gold
 * on transparent, which reads as drawn over a photograph; on the pale header
 * its white strokes would disappear, and darkening it with a CSS filter takes
 * the gold down with it and turns the mark muddy. So `scripts/optimize-images`
 * derives a second file in which only the white is repainted charcoal and the
 * gold is left untouched, and the component picks between them.
 *
 * Sized by height: the mark is 1.55 times wider than it is tall, and asking for
 * a square box was what made it render small inside its own padding.
 */
export default function Logo({ locale, height = 40, onLight = false, className = "" }) {
  const width = Math.round(height * RATIO);

  return (
    <Link
      href={localePath(locale, "/")}
      className={`inline-flex shrink-0 items-center ${className}`}
      aria-label="NESTA"
    >
      <Image
        src={onLight ? "/images/brand/nesta-logo-dark.png" : "/images/brand/nesta-logo.png"}
        alt="NESTA"
        width={width}
        height={height}
        priority
        sizes={`${width * 2}px`}
        style={{ width, height }}
      />
    </Link>
  );
}

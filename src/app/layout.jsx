import { Belleza, Lato } from "next/font/google";
import "./globals.css";

/**
 * Belleza carries the headings, Lato the text: the house faces, unchanged.
 *
 * Both are self-hosted by next/font at build time, so there is no request to
 * Google at runtime and no layout shift from a late swap.
 *
 * Belleza ships in a single weight. Headings are given their extra presence in
 * `globals.css` by size and by a hairline optical stroke, never by a
 * browser-synthesised bold, which smears the outlines at display size.
 */
const belleza = Belleza({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-display-family",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  variable: "--font-lato",
});

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfcfa" },
    { media: "(prefers-color-scheme: dark)", color: "#232120" },
  ],
  width: "device-width",
  initialScale: 1,
};

/**
 * The root layout carries only the font variables. Everything locale-dependent
 * (`lang`, the header, the footer) lives in `[locale]/layout.jsx`, which is
 * where the locale is actually known.
 *
 * The font classes go on `<html>`, not `<body>`. Tailwind's `@theme` resolves
 * `--font-display: var(--font-display-family), ...` against `:root`, which is
 * `<html>`: with the variables declared one level lower the substitution comes
 * back empty and every heading silently falls back to the system sans.
 */
export default function RootLayout({ children }) {
  return (
    <html className={`${belleza.variable} ${lato.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

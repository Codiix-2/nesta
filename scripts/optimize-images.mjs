/**
 * Image pipeline for NESTA.
 *
 * `assets/originals/` holds the untouched source files; this writes the masters
 * that ship in `public/images/`.
 *
 * The sources from the old site are already JPEG-compressed, so re-encoding
 * them would be lossy-on-lossy *and* bigger. So the master is a byte-identical
 * copy (only renamed to a clean slug) unless one of two things is true:
 *
 *   - it is larger than we ever need, in which case it is downscaled once with
 *     lanczos3 and encoded at high quality with 4:4:4 chroma, or
 *   - it is a photograph that was saved as a PNG (no alpha channel), which is
 *     lossless and therefore enormous, the hero is 2.6 MB that way and 0.5 MB
 *     as a quality-88 JPEG, with nothing visible lost.
 *
 * Those are the only steps where quality is spent.
 *
 * Delivery compression is next/image's job: it serves AVIF/WebP at the exact
 * width each viewport asks for, which is where the real savings are (see the
 * reported "AVIF @1280" column, that is roughly what a phone downloads).
 *
 *   npm run images
 */
import { readdir, mkdir, stat, copyFile, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "assets/originals";
const LOGO_LIGHT = "public/images/brand/nesta-logo.png";
const OUT = "public/images";

/** Longest edge we ever need: 2x a 1200px content column. */
const MAX_EDGE = 2400;

/**
 * The photographs that are painted full-bleed: the page heroes and the two
 * split panels on the home page.
 *
 * Every source we were given is 1280px wide. A full-bleed box on a 1512px
 * retina laptop has to be painted at 3024 device pixels, and on a 27" screen at
 * well over 5000, so the browser is left enlarging a 1280px picture by two to
 * four times with its own filter. That is what reads as pixelation, and it is
 * the single worst thing on the site visually.
 *
 * The detail is gone and nothing brings it back. What we can do is stop the
 * browser from doing the enlarging: these are resampled once, offline, with
 * lanczos3 and a light unsharp pass, so next/image has a 2400px master to serve
 * and the browser is left with a small step rather than a large one. Compared
 * side by side at the size a hero is actually painted, the difference is clear.
 *
 * Only these files get it. Enlarging a photograph that is never shown wider
 * than half a column spends bytes on nothing.
 *
 * The real fix is higher-resolution originals from the photographer. Drop them
 * into assets/originals/ under the same names and re-run; anything already big
 * enough skips this step on its own.
 */
const FULL_BLEED = new Set([
  "brand/boutique",
  "brand/restaurant-zaal",
  "dishes/nesta-13",
  "dishes/nesta-25",
  "dishes/nesta-28",
  "dishes/nesta-32",
  "dishes/tt-nesta-20",
]);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(jpe?g|png)$/i.test(entry.name)) yield full;
  }
}

const slug = (file) =>
  path
    .basename(file, path.extname(file))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

await rm(OUT, { recursive: true, force: true });

let masterBytes = 0;
let deliveredBytes = 0;
const rows = [];

for await (const file of walk(SRC)) {
  const rel = path.relative(SRC, path.dirname(file));
  const outDir = path.join(OUT, rel);
  await mkdir(outDir, { recursive: true });

  const meta = await sharp(file).metadata();
  // A PNG only stays a PNG if it actually needs the alpha channel; a PNG
  // photograph is just an oversized JPEG waiting to happen.
  const keepPng = /\.png$/i.test(file) && meta.hasAlpha;
  const ext = keepPng ? "png" : "jpg";
  const out = path.join(outDir, `${slug(file)}.${ext}`);
  const longestEdge = Math.max(meta.width ?? 0, meta.height ?? 0);
  const tooBig = longestEdge > MAX_EDGE;
  const transcode = /\.png$/i.test(file) && !meta.hasAlpha;
  const enlarge = !tooBig && longestEdge < MAX_EDGE && FULL_BLEED.has(path.join(rel, slug(file)));

  if (tooBig || transcode || enlarge) {
    let pipe = sharp(file).rotate().resize({
      width: MAX_EDGE,
      height: MAX_EDGE,
      fit: "inside",
      withoutEnlargement: !enlarge,
      kernel: "lanczos3",
    });
    // Resampling upwards always softens. The unsharp pass puts back the edge
    // definition it costs, and nothing more: pushed any harder it starts
    // drawing halos around the plate rims.
    if (enlarge) pipe = pipe.sharpen({ sigma: 0.8, m1: 0.6, m2: 0.9 });
    await (
      keepPng
        ? pipe.png({ compressionLevel: 9 })
        : pipe.jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: "4:4:4", progressive: true })
    ).toFile(out);
  } else {
    // Already at or below the size we need: copy it through untouched.
    await copyFile(file, out);
  }

  // What a phone actually downloads, once next/image has done its pass.
  const avif = await sharp(out)
    .resize({ width: 1280, withoutEnlargement: true })
    .avif({ quality: 64, effort: 6 })
    .toBuffer();

  const master = (await stat(out)).size;
  masterBytes += master;
  deliveredBytes += avif.length;
  rows.push([
    path.join(rel, path.basename(out)),
    `${meta.width}x${meta.height}`,
    tooBig
      ? `resized to ${MAX_EDGE}px`
      : enlarge
        ? `enlarged to ${MAX_EDGE}px (full-bleed)`
        : transcode
          ? "PNG photo -> JPEG"
          : "lossless copy",
    `${(master / 1024).toFixed(0)} kB`,
    `${(avif.length / 1024).toFixed(0)} kB`,
  ]);
}

const w = [0, 1, 2, 3, 4].map((i) => Math.max(...rows.map((r) => r[i].length)));
console.log(
  ["file", "source", "master step", "master", "AVIF @1280"]
    .map((h, i) => h.padEnd(w[i]))
    .join("  "),
);
for (const r of rows) console.log(r.map((c, i) => c.padEnd(w[i])).join("  "));
await buildLogoForLightGround();

console.log(
  `\n${rows.length} images, masters ${(masterBytes / 1024 / 1024).toFixed(1)} MB, ` +
    `delivered as AVIF ${(deliveredBytes / 1024).toFixed(0)} kB ` +
    `(avg ${(deliveredBytes / rows.length / 1024).toFixed(0)} kB each)`,
);

/**
 * Derives the header wordmark for a pale ground.
 *
 * The master is white and gold on transparent, which reads as drawn over a
 * photograph but loses its white strokes entirely on the light header. A CSS
 * filter cannot fix that selectively: darkening the white darkens the gold with
 * it and the mark turns muddy brown.
 *
 * So the white is repainted in the brand charcoal here, per pixel, and the gold
 * is left exactly as it is. The result is a second asset rather than a filter,
 * and the gold stays gold wherever the mark appears.
 */
async function buildLogoForLightGround() {
  const src = "assets/originals/brand/nesta-logo.png";
  const out = "public/images/brand/nesta-logo-dark.png";

  const image = sharp(src).ensureAlpha();
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });

  // #3D3A39, the charcoal the rest of the type is set in.
  const ink = [0x3d, 0x3a, 0x39];

  for (let i = 0; i < data.length; i += info.channels) {
    if (data[i + 3] < 8) continue;

    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    // Gold carries a clear red-to-blue spread; white and the greys around the
    // antialiased edges do not. That separates the two without a hard match.
    const isGold = r - b > 40;
    if (isGold) continue;

    const luma = (r + g + b) / 3 / 255;
    // Keep the antialiasing: the darker an edge pixel already is, the less of
    // the ink it takes, which preserves the smooth outline.
    data[i] = Math.round(ink[0] * luma + r * (1 - luma));
    data[i + 1] = Math.round(ink[1] * luma + g * (1 - luma));
    data[i + 2] = Math.round(ink[2] * luma + b * (1 - luma));
  }

  await sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } })
    .trim({ threshold: 5 })
    .png({ compressionLevel: 9 })
    .toFile(out);

  // The master carries a wide transparent margin, which made the mark render
  // small inside its box wherever it was placed. Trimming it means the box the
  // component asks for is filled by the mark itself.
  await sharp(src).trim({ threshold: 5 }).png({ compressionLevel: 9 }).toFile(LOGO_LIGHT);

  const { width, height } = await sharp(LOGO_LIGHT).metadata();
  console.log(`\nbrand/nesta-logo{,-dark}.png  trimmed to ${width}x${height}, gold preserved`);
}

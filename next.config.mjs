/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF first: it wins by a wide margin on the food photography.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 414, 640, 828, 1080, 1280, 1600, 1920, 2400],
    // Every quality value used anywhere in the app. Next 16 requires these to
    // be declared up front rather than accepting arbitrary values per image.
    qualities: [80, 82, 90],
    imageSizes: [96, 160, 240, 320, 480],
    minimumCacheTTL: 31536000,
  },
  poweredByHeader: false,
  async redirects() {
    return [
      // The carte now lives in the switch on /menu, so its old page redirects
      // there. Both the locale-prefixed path and the bare one from the previous
      // site are covered; the bare one arrives here after the middleware has
      // added a locale.
      { source: "/:locale(nl|fr|en)/a-la-carte", destination: "/:locale/menu", permanent: true },
      { source: "/a-la-carte", destination: "/nl/menu", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;

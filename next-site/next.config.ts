import type { NextConfig } from "next";

/**
 * Normal build (Node host, e.g. Vercel): image optimisation, proxy.ts and /api/contact work.
 * Static build for GitHub Pages: STATIC_EXPORT=1 (see scripts/export-pages.mjs).
 */
const isStatic = process.env.STATIC_EXPORT === "1";

const config: NextConfig = {
  poweredByHeader: false,
  ...(isStatic
    ? { output: "export", images: { unoptimized: true } }
    : { images: { formats: ["image/avif", "image/webp"] } }),
};
export default config;

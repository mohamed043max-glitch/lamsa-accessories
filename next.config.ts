import type { NextConfig } from "next";

/**
 * The store is fully static: every page is generated at build time and can be
 * hosted on any static host (Vercel, GitHub Pages, Netlify) with no server.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;

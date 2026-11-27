import type { NextConfig } from "next";

/**
 * Set NEXT_PUBLIC_BASE_PATH="/portfolio" when deploying to GitHub Pages
 * under https://<user>.github.io/portfolio. Leave it empty for Vercel
 * or a custom domain. The value is baked in at build time.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  // Emits /about/index.html style files, which static hosts handle best.
  trailingSlash: true,
  basePath,
  images: {
    // Required for `output: "export"` — no server-side image optimizer.
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

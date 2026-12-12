import type { NextConfig } from "next";

/**
 * PAGES=1 builds the static export for GitHub Pages, served from
 * https://indiestagers.github.io/indielabs/. Without it (the :8443 preview)
 * nothing below changes: a normal server build with real redirects.
 */
const PAGES = process.env.PAGES === "1";
const PAGES_BASE = "/indielabs";

const nextConfig: NextConfig = {
  // A second build dir lets a staging build run while a frozen one is under test.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // ~15 KB of Tailwind; inlining it removes the render-blocking request
  // that held back first paint on mobile (Lighthouse LCP).
  experimental: { inlineCss: true },
  ...(PAGES
    ? {
        output: "export",
        basePath: PAGES_BASE,
        // /crm/index.html, so GitHub Pages serves /crm/ without a 404 hop.
        trailingSlash: true,
        // No image optimizer on a static host.
        images: { unoptimized: true },
        env: {
          // Read by src/lib/withBase.ts for plain <img>/<video>/srcSet paths.
          NEXT_PUBLIC_BASE_PATH: PAGES_BASE,
          NEXT_PUBLIC_SITE_URL: `https://indiestagers.github.io${PAGES_BASE}/`,
        },
        // redirects() is not supported in an export: /voice-agents and
        // /services are small static pages that redirect instead.
      }
    : {
        async redirects() {
          return [
            // The receptionist story and the voice studio now share one page.
            { source: "/voice-agents", destination: "/ai-receptionist#studio", permanent: true },
            { source: "/services", destination: "/#services", permanent: true },
          ];
        },
      }),
};

export default nextConfig;

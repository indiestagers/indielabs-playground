import type { NextConfig } from "next";

/**
 * PAGES=1 builds the static export for GitHub Pages, served from
 * https://indiestagers.github.io/indielabs-playground/. Without it (the :8443 preview)
 * nothing below changes: a normal server build with real redirects.
 */
const PAGES = process.env.PAGES === "1";
const PAGES_BASE = "/indielabs-playground";

const nextConfig: NextConfig = {
  // A second build dir lets a staging build run while a frozen one is under test.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // ~15 KB of Tailwind; inlining it removes the render-blocking request
  // that held back first paint on mobile (Lighthouse LCP).
  experimental: { inlineCss: true },
  // A live dev preview opened through another hostname needs that origin
  // allowed for hot reload. Set DEV_ORIGIN when starting `next dev`; it is
  // read from the environment so no private hostname is committed.
  ...(process.env.DEV_ORIGIN ? { allowedDevOrigins: [process.env.DEV_ORIGIN] } : {}),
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
          // Live voice calls are off on Pages for now (lib/voiceDemo.ts).
          // Also build with NEXT_PUBLIC_VAPI_PUBLIC_KEY unset (see the build
          // script) so no key ships.
          NEXT_PUBLIC_VOICE_CALLS: "off",
          // Meta-tag CSP (lib in app/layout.tsx); static hosts send no headers.
          NEXT_PUBLIC_STATIC_CSP: "1",
        },
        // The Vapi SDK never ships on Pages: a stub stands in for it.
        turbopack: {
          resolveAlias: {
            "@vapi-ai/web": "./src/lib/vapiStub.ts",
            // …and no call code at all: the hook is a permanently idle stand-in.
            "@/lib/useVapiCall": "./src/lib/useVapiCallOff.ts",
          },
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

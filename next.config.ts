import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A second build dir lets a staging build run while a frozen one is under test.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // ~15 KB of Tailwind; inlining it removes the render-blocking request
  // that held back first paint on mobile (Lighthouse LCP).
  experimental: { inlineCss: true },
  async redirects() {
    return [
      // The receptionist story and the voice studio now share one page.
      { source: "/voice-agents", destination: "/ai-receptionist#studio", permanent: true },
      { source: "/services", destination: "/#services", permanent: true },
    ];
  },
};

export default nextConfig;

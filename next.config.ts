import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The receptionist story and the voice studio now share one page.
      { source: "/voice-agents", destination: "/ai-receptionist#studio", permanent: true },
      { source: "/services", destination: "/#services", permanent: true },
    ];
  },
};

export default nextConfig;

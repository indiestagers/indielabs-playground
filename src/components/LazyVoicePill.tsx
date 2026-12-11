"use client";

import dynamic from "next/dynamic";

/**
 * The floating call pill pulls in the motion + Vapi client code. It is not
 * needed for first paint, so it loads after hydration in its own chunk.
 */
export const LazyVoicePill = dynamic(
  () => import("@/components/VoicePill").then((m) => m.VoicePill),
  { ssr: false },
);

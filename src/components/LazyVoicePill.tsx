"use client";

import dynamic from "next/dynamic";
import { CALLS_ON } from "@/lib/voiceDemo";

/**
 * The floating call pill pulls in the motion + Vapi client code. It is not
 * needed for first paint, so it loads after hydration in its own chunk.
 */
const Pill = dynamic(
  () => import("@/components/VoicePill").then((m) => m.VoicePill),
  { ssr: false },
);

/** Hidden while the live demo is off: a "Talk to Vera" button that can't
 *  call would be a dead button. */
export function LazyVoicePill(props: { waitForHero?: boolean }) {
  return CALLS_ON ? <Pill {...props} /> : null;
}

import type { Metadata } from "next";
import { StaticRedirect } from "@/components/StaticRedirect";

export const metadata: Metadata = {
  title: "Voice studio",
  alternates: { canonical: "/ai-receptionist" },
  robots: { index: false, follow: true },
};

export default function VoiceAgentsMoved() {
  return <StaticRedirect to="/ai-receptionist/#studio" label="the voice studio" />;
}

"use client";

import type { CallState, TranscriptLine } from "@/lib/useVapiCall";

/**
 * Stands in for useVapiCall on builds with the live demo off (aliased in
 * next.config.ts), so no call code or SDK reaches the bundle. Same shape,
 * permanently idle; the UI doesn't offer a call there anyway.
 */
const NO_LINES: TranscriptLine[] = [];
const noop = () => {};

export function useVapiCall(publicKey?: string) {
  void publicKey;
  return {
    state: "idle" as CallState,
    agentSpeaking: false,
    volume: 0,
    transcript: NO_LINES,
    error: null as string | null,
    ended: false,
    start: async (assistantId: string) => {
      void assistantId;
    },
    stop: noop,
    isConfigured: false,
  };
}

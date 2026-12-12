"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type Vapi from "@vapi-ai/web";
import { DEMO_MAX_SECONDS } from "@/lib/voiceDemo";

/**
 * Browser-side Vapi call controller.
 *
 * Ported from the production `voice-demo.js` on indiestagers.com, keeping the
 * three behaviours that made it reliable there:
 *   1. The SDK is code-split and only fetched on first call attempt, so it
 *      never lands in the hero's critical path.
 *   2. Microphone permission is requested by us BEFORE handing off to Vapi.
 *      Without this, a denial leaves Vapi's WebRTC layer retrying device
 *      access forever and the UI hangs on "Connecting…" with no error.
 *   3. A connect watchdog. If the call never reaches `call-start`, we tear
 *      down and show retry copy rather than sitting on a dead spinner.
 *
 * Unlike the original this imports from the bundled npm package rather than
 * esm.sh, so there is no third-party CDN in the runtime path.
 */

export type CallState = "idle" | "connecting" | "active";

export type TranscriptLine = {
  id: number;
  role: "user" | "assistant";
  text: string;
};

const CONNECT_TIMEOUT_MS = 20_000;

/** Errors that mean "the mic is unavailable", not "the network failed". */
const MIC_ERRORS = new Set([
  "NotAllowedError",
  "NotFoundError",
  "SecurityError",
  "NotReadableError",
]);

export function useVapiCall(publicKey: string | undefined) {
  const [state, setState] = useState<CallState>("idle");
  /** True while the *agent* is speaking — drives the orb's reactive state. */
  const [agentSpeaking, setAgentSpeaking] = useState(false);
  /** 0..1 mic/agent volume, for waveform reactivity. */
  const [volume, setVolume] = useState(0);
  const [transcript, setTranscript] = useState<TranscriptLine[]>([]);
  const [error, setError] = useState<string | null>(null);
  /** The last call ended on Vapi's side (the demo time cap), not by us. */
  const [ended, setEnded] = useState(false);

  const vapiRef = useRef<Vapi | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lineId = useRef(0);
  /** Guards against setState after unmount during the async SDK import. */
  const mounted = useRef(true);
  // Bumped by every start/stop so an in-flight start can tell it was superseded.
  const attemptRef = useRef(0);
  /** Set when we hang up, so call-end can tell our stop from the cap. */
  const stoppedByUs = useRef(false);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    attemptRef.current++;
    stoppedByUs.current = true;
    clearTimer();
    try {
      vapiRef.current?.stop();
    } catch {
      // stop() throws if the call already ended; nothing to recover.
    }
    if (mounted.current) {
      setState("idle");
      setAgentSpeaking(false);
      setVolume(0);
    }
  }, [clearTimer]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      clearTimer();
      try {
        vapiRef.current?.stop();
      } catch {
        /* already torn down */
      }
      vapiRef.current = null;
    };
  }, [clearTimer]);

  const getClient = useCallback(async (): Promise<Vapi> => {
    if (vapiRef.current) return vapiRef.current;
    if (!publicKey) throw new Error("missing-public-key");

    const { default: VapiCtor } = await import("@vapi-ai/web");
    const client = new VapiCtor(publicKey);

    client.on("call-start", () => {
      clearTimer();
      if (!mounted.current) return;
      setState("active");
      setError(null);
    });

    client.on("call-end", () => {
      clearTimer();
      if (!mounted.current) return;
      if (!stoppedByUs.current) setEnded(true);
      setState("idle");
      setAgentSpeaking(false);
      setVolume(0);
    });

    client.on("speech-start", () => mounted.current && setAgentSpeaking(true));
    client.on("speech-end", () => mounted.current && setAgentSpeaking(false));

    client.on("volume-level", (v: number) => {
      if (mounted.current) setVolume(v);
    });

    // Only final transcripts reach the panel — partials thrash the DOM and
    // make the text visibly rewrite itself mid-sentence.
    client.on("message", (msg: Record<string, unknown>) => {
      if (!mounted.current) return;
      if (msg?.type !== "transcript" || msg?.transcriptType !== "final") return;
      const role = msg.role === "assistant" ? "assistant" : "user";
      const text = String(msg.transcript ?? "").trim();
      if (!text) return;
      setTranscript((prev) => [
        ...prev,
        { id: lineId.current++, role, text },
      ]);
    });

    client.on("error", (e: unknown) => {
      console.warn("[vapi] call error", e);
      clearTimer();
      if (!mounted.current) return;
      setState("idle");
      setAgentSpeaking(false);
      setError("Demo unavailable — tap to retry.");
    });

    vapiRef.current = client;
    return client;
  }, [publicKey, clearTimer]);

  /**
   * Ask for the mic ourselves so a denial fails fast and legibly. The stream
   * is released immediately — Vapi opens its own once the call starts.
   */
  const ensureMic = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) return;
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach((t) => t.stop());
  }, []);

  const start = useCallback(
    async (assistantId: string) => {
      if (state === "active" || state === "connecting") {
        stop();
        return;
      }

      setError(null);
      setEnded(false);
      stoppedByUs.current = false;
      setTranscript([]);
      setState("connecting");
      const attempt = ++attemptRef.current;
      // Stop pressed, another start, or unmount while awaiting permission/SDK.
      const cancelled = () => attempt !== attemptRef.current || !mounted.current;

      try {
        await ensureMic();
        if (cancelled()) return;
        const client = await getClient();
        if (cancelled()) return;

        clearTimer();
        timerRef.current = setTimeout(() => {
          // Never leave the UI parked on "Connecting…".
          try {
            client.stop();
          } catch {
            /* noop */
          }
          if (!mounted.current) return;
          setState("idle");
          setError("Couldn't connect — tap to retry.");
        }, CONNECT_TIMEOUT_MS);

        // Hard cap per demo call, enforced by Vapi (about $0.15 a call).
        await client.start(assistantId, { maxDurationSeconds: DEMO_MAX_SECONDS });
        if (cancelled()) {
          clearTimer();
          try {
            client.stop();
          } catch {
            /* noop */
          }
        }
      } catch (e) {
        if (cancelled()) return;
        console.warn("[vapi] could not start", e);
        clearTimer();
        try {
          vapiRef.current?.stop();
        } catch {
          /* noop */
        }
        if (!mounted.current) return;
        setState("idle");

        const name = e instanceof Error ? e.name : "";
        const msg = e instanceof Error ? e.message : "";
        if (MIC_ERRORS.has(name)) {
          setError("Microphone needed — allow it, then tap again.");
        } else if (msg === "missing-public-key") {
          setError("Voice demo isn't configured yet.");
        } else {
          setError("Demo unavailable — tap to retry.");
        }
      }
    },
    [state, stop, ensureMic, getClient, clearTimer],
  );

  return {
    state,
    agentSpeaking,
    volume,
    transcript,
    error,
    ended,
    start,
    stop,
    isConfigured: Boolean(publicKey),
  };
}

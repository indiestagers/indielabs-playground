"use client";

import Link from "next/link";
import { useVapiCall } from "@/lib/useVapiCall";
import { PERSONAS } from "@/lib/personas";
import { DEMO_ENDED_LINE, DEMO_LIMIT_NOTE } from "@/lib/voiceDemo";

const PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY;
/** The receptionist demo assistant (same Vera voice as every demo agent). */
const VERA =
  PERSONAS.find(
    (p) => p.slug === "real-estate-receptionist" && p.assistantId,
  ) ?? PERSONAS.find((p) => p.assistantId);

/**
 * The live half of "Talk to me": a voice chat with Vera in the browser.
 * Loaded only on builds with live calls on (see TalkToMe).
 */
/** Rendered only while the panel is open; closing it unmounts this, which hangs up. */
export function TalkLive({ titleId }: { titleId: string }) {
  const { state, agentSpeaking, transcript, error, ended, start, stop } =
    useVapiCall(PUBLIC_KEY);
  const inCall = state === "active" || state === "connecting";

  const last = transcript[transcript.length - 1];
  const status =
    state === "connecting"
      ? "Connecting…"
      : state === "active"
        ? agentSpeaking
          ? "Vera is speaking."
          : "Listening. Go ahead."
        : (error ?? (ended ? DEMO_ENDED_LINE : DEMO_LIMIT_NOTE));

  return (
    <>
      <h2 id={titleId} className="pr-8">
        Talk to Vera.
      </h2>
      <p className="mt-2">
        Ask her anything about how she&apos;d answer your phone. She&apos;s an
        AI assistant.
      </p>
      <p className="talk-line" aria-live="polite">
        <span
          className="talk-dot"
          data-live={state === "active" ? "" : undefined}
          aria-hidden="true"
        />
        {last && inCall
          ? `${last.role === "assistant" ? "Vera" : "You"}: ${last.text}`
          : status}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="pill pill-ghost"
          onClick={() =>
            inCall ? stop() : VERA?.assistantId && void start(VERA.assistantId)
          }
        >
          {inCall ? "End the call" : "Start talking"}
        </button>
        <Link href="/contact" className="pill pill-book">
          Book a call
        </Link>
      </div>
    </>
  );
}

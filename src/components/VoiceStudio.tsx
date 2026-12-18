"use client";

import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PERSONAS, type Persona } from "@/lib/personas";
import { AVATAR } from "@/lib/avatar";
import Link from "next/link";
import { useVapiCall } from "@/lib/useVapiCall";
import { CALLS_ON, DEMO_ENDED_LINE, DEMO_LIMIT_NOTE, DEMO_SOON_NOTE } from "@/lib/voiceDemo";

/**
 * The voice studio: pick a business, talk to its agent.
 *
 * One assistant per persona, selected by id. The browser never sees or sends
 * a system prompt, see the note at the top of lib/personas.ts for why that
 * matters more than it looks like it does.
 */

// With the demo off, no key is read (and the export ships none).
const PUBLIC_KEY = CALLS_ON ? process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY : undefined;

const noSub = () => () => {};

export function VoiceStudio() {
  const [active, setActive] = useState<Persona>(PERSONAS[0]);
  // Match the server on the first render (it can't know the preference),
  // then switch: avoids a hydration mismatch under reduced motion.
  const hydrated = useSyncExternalStore(noSub, () => true, () => false);
  const reduceMotion = useReducedMotion() && hydrated;
  const { state, agentSpeaking, volume, transcript, error, ended, start, stop } =
    useVapiCall(PUBLIC_KEY);

  const inCall = state === "active" || state === "connecting";

  const onPick = (p: Persona) => {
    if (!p.live) return;
    // Switching persona mid-call would silently talk to the wrong agent.
    if (inCall) stop();
    setActive(p);
  };

  const onToggleCall = () => {
    if (inCall) {
      stop();
      return;
    }
    if (active.assistantId) void start(active.assistantId);
  };

  const status =
    state === "connecting"
      ? "Connecting…"
      : state === "active"
        ? agentSpeaking
          ? `${AVATAR.name} is speaking`
          : "Listening. Go ahead."
        : (error ?? (ended ? DEMO_ENDED_LINE : `Talk to ${AVATAR.name}`));

  return (
    <div className="mx-auto max-w-5xl px-6 md:px-10">
      {/* ---- Persona picker ------------------------------------------ */}
      <div
        role="tablist"
        aria-label="Choose a business type"
        className="flex flex-wrap gap-2"
      >
        {PERSONAS.map((p) => {
          const selected = p.slug === active.slug;
          const unavailable = !p.live;
          return (
            <button
              key={p.slug}
              role="tab"
              type="button"
              aria-selected={selected}
              disabled={unavailable}
              onClick={() => onPick(p)}
              // No aria-label: the visible text ("Name, SOON") is the name, so
              // voice-control users can say what they see.
              className={`pill border transition-colors ${
                selected
                  ? "border-ink-100 bg-ink-100 text-ink-950"
                  : unavailable
                    ? "cursor-not-allowed border-ink-800 text-ink-500"
                    : "border-ink-700 text-ink-300 hover:border-ink-500 hover:text-ink-100"
              }`}
            >
              {p.name}
              {unavailable ? (
                <span className="text-[0.625rem] tracking-wider opacity-70">
                  <span className="sr-only">, </span>SOON
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {/* ---- Stage --------------------------------------------------- */}
      <div className="mt-14 grid gap-14 md:grid-cols-[1fr_auto] md:items-center md:gap-20">
        <div>
          {/* Keyed remount, deliberately NOT wrapped in AnimatePresence.
              `mode="wait"` stalls here, the exiting node keeps the DOM and
              the incoming persona never mounts. It also costs ~350ms of dead
              air before the new content appears, which is exactly wrong for
              a picker where the whole point is that it responds instantly. */}
          <div>
            <motion.div
              key={active.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Framed as "Vera as X", never "X", she is the same person
                  you met on the landing page, doing a different job. The
                  product being sold is one voice that adapts, so the UI must
                  not present five unrelated agents. */}
              <p className="eyebrow">{active.role}</p>
              <h2 className="mt-3 font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] text-ink-100 md:text-6xl">
                <span className="text-ink-400">{AVATAR.name} as</span>
                <br />
                {active.name}
              </h2>
              <p className="mt-5 max-w-md text-ink-400">{active.blurb}</p>

              <div className="mt-8">
                <p className="eyebrow mb-3">Try saying</p>
                <ul className="space-y-2">
                  {active.prompts.map((q) => (
                    <li
                      key={q}
                      className="text-lg text-ink-200 md:text-xl"
                    >
                      “{q}”
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ---- Call button ------------------------------------------- */}
        {CALLS_ON ? (
        <div className="flex flex-col items-center gap-5">
          <CallButton
            state={state}
            agentSpeaking={agentSpeaking}
            volume={volume}
            reduceMotion={Boolean(reduceMotion)}
            onClick={onToggleCall}
            label={
              inCall
                ? "End the call"
                : `Start a call with ${AVATAR.name} as the ${active.name.toLowerCase()}`
            }
          />
          <p
            aria-live="polite"
            className={`text-center text-sm ${
              error ? "text-ink-100" : "text-ink-400"
            }`}
          >
            {status}
          </p>
          {ended && !error ? (
            <Link href="/contact" className="pill pill-book">
              Book a call
            </Link>
          ) : null}
          <p className="max-w-[18rem] text-center text-sm text-ink-300">
            Uses your microphone. {DEMO_LIMIT_NOTE} Nothing is stored after the
            call ends.
          </p>
        </div>
        ) : (
          // Demo off: a quiet, non-interactive disc (no dead button), and the
          // one way to hear her for now.
          <div className="flex flex-col items-center gap-5">
            <div
              role="img"
              aria-label={`${AVATAR.name}: ${DEMO_SOON_NOTE.toLowerCase()}`}
              className="flex h-40 w-40 items-center justify-center rounded-full border border-ink-700 md:h-48 md:w-48"
            >
              <span className="flex h-28 w-28 items-center justify-center rounded-full bg-ink-900 md:h-32 md:w-32">
                <MicIcon muted />
              </span>
            </div>
            <p className="text-center text-sm text-ink-300">{DEMO_SOON_NOTE}</p>
            <Link href="/contact" className="pill pill-book">
              Book a call to hear {AVATAR.name}
            </Link>
          </div>
        )}
      </div>

      {/* ---- Transcript --------------------------------------------- */}
      <AnimatePresence>
        {transcript.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 overflow-hidden"
          >
            <p className="eyebrow mb-4">Transcript</p>
            <ul className="max-h-72 space-y-3 overflow-y-auto rounded-xl border border-ink-800 bg-ink-900/60 p-5">
              {transcript.map((line) => (
                <li key={line.id} className="flex gap-3 text-sm">
                  <span
                    className={`shrink-0 font-mono text-[0.6875rem] tracking-wider uppercase ${
                      line.role === "assistant"
                        ? "text-ink-100"
                        : "text-ink-400"
                    }`}
                  >
                    {line.role === "assistant" ? "Agent" : "You"}
                  </span>
                  <span className="text-ink-300">{line.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function CallButton({
  state,
  agentSpeaking,
  volume,
  reduceMotion,
  onClick,
  label,
}: {
  state: "idle" | "connecting" | "active";
  agentSpeaking: boolean;
  volume: number;
  reduceMotion: boolean;
  onClick: () => void;
  label: string;
}) {
  const live = state === "active";

  // Rings only animate during a live call. A button that pulses at rest reads
  // as an ad; one that comes alive on connect reads as a real line opening.
  const ringsActive = live && !reduceMotion;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="relative flex h-40 w-40 items-center justify-center rounded-full md:h-48 md:w-48"
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute inset-0 rounded-full border border-ink-100/30"
          animate={
            ringsActive
              ? { scale: [1, 1.45], opacity: [0.7, 0] }
              : { scale: 1, opacity: 0.18 }
          }
          transition={
            ringsActive
              ? {
                  duration: 2.6,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: i * 0.85,
                }
              : { duration: 0.4 }
          }
        />
      ))}

      {/* Core. Scales with measured volume while the agent talks, so the
          button is genuinely reactive rather than looping an animation. */}
      <motion.span
        className="relative flex h-28 w-28 items-center justify-center rounded-full bg-signal-500 md:h-32 md:w-32"
        animate={{
          scale:
            reduceMotion || !live
              ? 1
              : 1 + (agentSpeaking ? Math.min(volume, 1) * 0.16 : 0.02),
          opacity: state === "connecting" ? 0.6 : 1,
        }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
      >
        {live ? <EndIcon /> : <MicIcon />}
      </motion.span>
    </button>
  );
}

function MicIcon({ muted = false }: { muted?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={muted ? "var(--color-ink-400)" : "#100b00"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-9 w-9"
      aria-hidden="true"
    >
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M6 11a6 6 0 0 0 12 0" />
      <line x1="12" y1="17" x2="12" y2="21" />
      <line x1="8.5" y1="21" x2="15.5" y2="21" />
    </svg>
  );
}

function EndIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="#100b00"
      className="h-9 w-9"
      aria-hidden="true"
    >
      <path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85a1 1 0 0 1-1.39-.03L.29 13.9a1 1 0 0 1 0-1.41C3.34 9.44 7.46 7.7 12 7.7s8.66 1.74 11.71 4.79a1 1 0 0 1 0 1.41l-2.5 2.54a1 1 0 0 1-1.39.03 12.4 12.4 0 0 0-2.66-1.85.99.99 0 0 1-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z" />
    </svg>
  );
}

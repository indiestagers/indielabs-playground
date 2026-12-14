"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";

/**
 * Hero: the robot introduces itself.
 *
 * AUTOPLAY — the constraint this whole component is shaped around:
 * Chrome, Safari and Firefox all refuse to autoplay audio until the user has
 * interacted with the page. There is no flag or library that changes this.
 * So the robot always starts MUTED, and its opening line is carried by
 * on-screen kinetic type, which additionally gives us real text for SEO and
 * screen readers, and works for the large share of visitors who browse muted.
 *
 * Audio is opt-in two ways: the speaker affordance, or the first click
 * anywhere on the page (browsers count that as the interaction gesture, so
 * the line picks up mid-sentence rather than restarting).
 *
 * `videoSrc` is the slot for the Higgsfield render. Until it exists the
 * component draws a reactive orb, which is a deliberate placeholder rather
 * than a broken <video>.
 */

/** The robot's opening line, in reveal beats. Keep in sync with the VO. */
const BEATS = [
  { text: "Hi — I'm not a video.", tone: "lead" },
  { text: "I'm a voice agent.", tone: "lead" },
  {
    text: "The world is still arguing about AI.",
    tone: "muted",
  },
  {
    text: "I'm already answering your phone.",
    tone: "accent",
  },
] as const;

type Props = {
  /** Path to the Higgsfield robot render, e.g. "/robot/hero.mp4". */
  videoSrc?: string;
  /** Poster frame; also the LCP image while the video buffers. */
  posterSrc?: string;
};

export function RobotHero({ videoSrc, posterSrc }: Props) {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  // First interaction anywhere unmutes. Registered once, removes itself.
  useEffect(() => {
    if (!videoSrc) return;
    const el = videoRef.current;
    if (!el) return;

    const onFirstGesture = () => {
      el.muted = false;
      // play() can still reject (e.g. the gesture wasn't trusted); keep the
      // UI honest by only flipping the control when audio really started.
      el.play().then(
        () => setMuted(false),
        () => {
          el.muted = true;
        },
      );
    };

    window.addEventListener("pointerdown", onFirstGesture, { once: true });
    window.addEventListener("keydown", onFirstGesture, { once: true });
    return () => {
      window.removeEventListener("pointerdown", onFirstGesture);
      window.removeEventListener("keydown", onFirstGesture);
    };
  }, [videoSrc]);

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const next = !muted;
    el.muted = next;
    if (!next) void el.play().catch(() => undefined);
    setMuted(next);
  };

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-ink-950">
      {/* ---- Robot layer ------------------------------------------------ */}
      <div className="absolute inset-0 flex items-center justify-center">
        {videoSrc ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover opacity-90"
            src={videoSrc}
            poster={posterSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        ) : (
          <VoiceOrbPlaceholder reduceMotion={Boolean(reduceMotion)} />
        )}
      </div>

      {/* Vignette. Keeps the corners black so the type never fights the
          render, whatever Higgsfield gives us back. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,5,6,0.85)_100%)]"
      />

      {/* ---- Brand wordmark, occluded by the robot ---------------------- */}
      {/* The Pagani move: enormous name with the product sitting across its
          middle. Parked in the upper 42% so it never lands behind the copy
          block — overlapping ghost type behind body text is the single
          fastest way to make this pattern look amateur. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[42%] flex -translate-y-1/2 justify-center"
      >
        <motion.span
          // Settles by scale only. Fading it in from 0 made this 7% ghost
          // word the page's LCP, ~1.6 s late on mobile.
          initial={reduceMotion ? false : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="occluded-word text-ink-100/[0.07] select-none whitespace-nowrap"
        >
          INDIELABS
        </motion.span>
      </div>

      {/* Bottom scrim. Guarantees the copy always sits on darkness no matter
          what the Higgsfield render does in that region. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[58%] bg-gradient-to-t from-ink-950 via-ink-950/90 to-transparent"
      />

      {/* ---- Nav -------------------------------------------------------- */}
      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-6 md:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="block h-2 w-2 rounded-full bg-signal-500"
          />
          <span className="font-display text-sm font-bold tracking-[0.14em] text-ink-100">
            INDIELABS
          </span>
        </Link>

        <nav className="flex items-center gap-2">
          <Link
            href="/ai-receptionist#studio"
            className="pill pill-ghost hidden sm:inline-flex"
          >
            Voice agents
          </Link>
          <Link href="/contact" className="pill pill-solid">
            Book a call
          </Link>
        </nav>
      </header>

      {/* ---- The robot's line, as kinetic type -------------------------- */}
      <div className="absolute inset-x-0 bottom-0 z-30 px-6 pb-16 md:px-10 md:pb-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="eyebrow mb-5"
            >
              Indielabs — Voice AI
            </motion.p>

            <h1 className="flex flex-col gap-1.5">
              {BEATS.map((beat, i) => (
                <BeatLine
                  key={beat.text}
                  text={beat.text}
                  tone={beat.tone}
                  delay={0.5 + i * 0.85}
                  reduceMotion={Boolean(reduceMotion)}
                />
              ))}
            </h1>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 4.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link href="/ai-receptionist#studio" className="pill pill-solid">
                Hear it answer
              </Link>
              <Link href="#plan" className="pill pill-ghost">
                See the price
              </Link>
            </motion.div>
          </div>

          {/* Controls column */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4.4, duration: 0.6 }}
            className="flex items-center gap-4 md:flex-col md:items-end"
          >
            {videoSrc ? (
              <button
                type="button"
                onClick={toggleMute}
                aria-pressed={!muted}
                className="pill pill-ghost"
              >
                <span aria-hidden="true">{muted ? "🔇" : "🔊"}</span>
                {muted ? "Turn on sound" : "Sound on"}
              </button>
            ) : null}

            <span className="eyebrow hidden md:block">Scroll</span>
            <motion.span
              aria-hidden="true"
              animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="block h-8 w-px bg-gradient-to-b from-ink-500 to-transparent"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function BeatLine({
  text,
  tone,
  delay,
  reduceMotion,
}: {
  text: string;
  tone: "lead" | "muted" | "accent";
  delay: number;
  reduceMotion: boolean;
}) {
  const cls =
    tone === "accent"
      ? "font-display font-bold tracking-[-0.03em] text-ink-200 text-2xl md:text-4xl"
      : tone === "muted"
        ? "font-sans text-ink-400 text-lg md:text-2xl"
        : "font-display font-semibold text-ink-100 text-xl md:text-3xl tracking-[-0.02em]";

  // Word-level stagger reads as speech; character-level reads as a glitch
  // effect and fights the "someone is talking to you" premise.
  const words = text.split(" ");

  return (
    <span className={`block ${cls}`}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={reduceMotion ? false : { opacity: 0, y: "0.4em" }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: delay + i * 0.055,
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block whitespace-pre"
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Stand-in for the Higgsfield robot render. Concentric rings breathing around
 * a warm core — reads as "something is listening" rather than "asset missing".
 * Delete once `videoSrc` is wired.
 */
function VoiceOrbPlaceholder({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-[min(70vw,34rem)] w-[min(70vw,34rem)] items-center justify-center"
    >
      {[0, 1, 2, 3].map((i) => (
        <motion.span
          key={i}
          className="absolute rounded-full border border-signal-500/20"
          style={{ inset: `${i * 11}%` }}
          animate={
            reduceMotion
              ? undefined
              : { scale: [1, 1.045, 1], opacity: [0.35, 0.75, 0.35] }
          }
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.45,
          }}
        />
      ))}

      <motion.span
        className="absolute inset-[34%] rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(255,176,32,0.55),rgba(255,176,32,0.06)_60%,transparent_72%)] blur-xl"
        animate={reduceMotion ? undefined : { scale: [1, 1.12, 1] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.span
        className="absolute inset-[43%] rounded-full bg-signal-500/80 blur-md"
        animate={reduceMotion ? undefined : { opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

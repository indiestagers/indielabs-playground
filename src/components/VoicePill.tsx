"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SCRIPT_ENDS_AT } from "@/lib/heroScript";
import { AVATAR } from "@/lib/avatar";

/**
 * The persistent voice affordance — it rises from the bottom the moment Vera
 * finishes her line, then follows the visitor everywhere.
 *
 * It arrives as a ringing handset and then *opens*: the label slides out
 * horizontally from behind the icon. That ordering matters. A phone ringing
 * is a thing that demands an answer, which is exactly the instinct we want;
 * a label that's already there is just another button. The icon keeps ringing
 * on a slow cycle afterwards so the affordance stays alive without nagging.
 *
 * The trigger matters too. Tying it to scroll depth meant it could appear
 * while she was still mid-sentence — two things competing during the one
 * moment the page has to land. Now it waits for her to stop talking, so the
 * sequence reads as cause and effect: she tells you she isn't a person, then
 * a phone starts ringing. On any page but home there is no performance to
 * wait for, so it appears on first scroll instead.
 *
 * It deliberately does NOT start a call. A cold call from a floating button
 * gives the visitor no idea who they're about to talk to; the dedicated page
 * lets them pick a persona first, which demos far better.
 */

type Props = {
  /**
   * True on the landing page, where the pill waits for Vera's line to finish.
   * Elsewhere it falls back to a small scroll threshold.
   */
  waitForHero?: boolean;
};

const SCROLL_FALLBACK = 0.45;
/** Gap between the pill landing and the label sliding open. */
const OPEN_DELAY = 0.55;

export function VoicePill({ waitForHero = false }: Props) {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  // Phones: step aside while the page is moving so it never sits on text.
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    let t = 0;
    const onScroll = () => {
      setMoving(true);
      window.clearTimeout(t);
      t = window.setTimeout(() => setMoving(false), 650);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(t);
    };
  }, []);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!waitForHero) {
      const onScroll = () => {
        setVisible(window.scrollY > window.innerHeight * SCROLL_FALLBACK);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    // Reduced motion means the beats render immediately, so there is no
    // performance to wait out — same path, zero delay. Going through the
    // timer rather than setting state in the effect body keeps this off
    // React's cascading-render path.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(
      () => setVisible(true),
      reduced ? 0 : SCRIPT_ENDS_AT * 1000,
    );

    // If they scroll past the hero before she's done, they've opted out of the
    // performance — give them the CTA rather than making them wait for it.
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 0.6) {
        setVisible(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, [waitForHero]);

  // Open the label a beat after the pill lands, so the ring reads first.
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setOpen(true), OPEN_DELAY * 1000);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 96 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 96 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="voice-pill fixed right-5 bottom-5 z-50 md:right-8 md:bottom-8"
          data-moving={moving ? "" : undefined}
        >
          <Link
            href="/ai-receptionist#studio"
            aria-label={`Talk to ${AVATAR.name} — live voice agent in your browser`}
            className="group flex items-center gap-3.5 rounded-full border border-ink-700 bg-ink-900 py-3 pr-3 pl-3 transition-colors hover:border-signal-500/60 md:py-3.5"
          >
            <RingingHandset reduceMotion={Boolean(reduceMotion)} />

            {/* The label slides out horizontally from behind the handset. */}
            <motion.span
              initial={reduceMotion ? false : { width: 0, opacity: 0 }}
              animate={
                open || reduceMotion
                  ? { width: "auto", opacity: 1 }
                  : { width: 0, opacity: 0 }
              }
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden whitespace-nowrap"
            >
              <span className="flex flex-col pr-3 leading-tight">
                <span className="text-sm font-medium text-ink-100">
                  Talk to {AVATAR.name}
                </span>
                <span className="mt-0.5 text-[0.6875rem] text-ink-400">
                  Live · in your browser
                </span>
              </span>
            </motion.span>
          </Link>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/**
 * A handset that rings: two arcs pulsing outward, and the icon itself
 * shaking on a slow cycle with a long rest between rings — the rhythm of an
 * actual phone rather than a continuous wobble, which reads as an ad.
 */
function RingingHandset({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="relative flex h-11 w-11 shrink-0 items-center justify-center md:h-12 md:w-12"
    >
      {[0, 1].map((i) => (
        <motion.span
          key={i}
          className="absolute inset-0 rounded-full border border-signal-500/45"
          animate={
            reduceMotion ? undefined : { scale: [1, 1.55], opacity: [0.65, 0] }
          }
          transition={{
            duration: 2.2,
            repeat: Infinity,
            repeatDelay: 0.6,
            ease: "easeOut",
            delay: i * 1.1,
          }}
        />
      ))}

      <span className="relative flex h-full w-full items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_32%,#ffd68a,#ffb020_46%,#a86400_100%)]">
        <motion.svg
          viewBox="0 0 24 24"
          className="h-5 w-5 md:h-[1.375rem] md:w-[1.375rem]"
          fill="#100b00"
          animate={
            reduceMotion ? undefined : { rotate: [0, -14, 12, -9, 7, -3, 0] }
          }
          transition={{
            duration: 0.75,
            repeat: Infinity,
            repeatDelay: 2.1,
            ease: "easeInOut",
          }}
        >
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.5.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.57 3.5a1 1 0 0 1-.25 1l-2.22 2.3z" />
        </motion.svg>
      </span>
    </span>
  );
}

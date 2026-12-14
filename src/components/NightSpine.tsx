"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The "one night" spine — the device that makes the page read as one
 * continuous thing rather than seven stacked sections.
 *
 * Scroll position IS time. The page opens at 11:42pm with Vera finishing a
 * call and ends at 7:15am with the owner arriving to a full calendar. Two
 * things carry that, and neither costs a single extra second of video:
 *
 *   1. The room light. A CSS custom property on <html>, driven by global
 *      scroll progress, moving true black -> faint amber -> cold pre-dawn
 *      pre-dawn -> warm morning. Every section inherits it, so the whole page
 *      shifts together.
 *   2. A running clock and a call counter, fixed in the corner. Diegetic and
 *      quiet. The counter is the only place on this site where a number is
 *      allowed to count up, because by the time you reach "41 calls last
 *      night" in the stats you watched it happen instead of being told.
 *
 * Written to a CSS variable rather than React state on purpose — scroll-rate
 * setState would re-render the entire page tree on every frame. Only the
 * clock and counter (cheap, isolated) use state, and both are throttled to
 * rAF.
 */

/** 23:42 -> 07:15 the next morning, in minutes since midnight. */
const START_MIN = 23 * 60 + 42;
const END_MIN = 24 * 60 + 7 * 60 + 15;
const CALLS_TOTAL = 41;

/** Keyframes of the night, as [progress, r, g, b] ambient tint. */
const LIGHT: Array<[number, number, number, number]> = [
  [0.0, 5, 5, 6], // deep night
  [0.35, 18, 12, 4], // lamp-lit warmth
  [0.62, 10, 9, 8], // pre-dawn: warm black, no second hue
  [0.85, 20, 16, 12], // first light
  [1.0, 28, 24, 20], // morning
];

function mix(p: number): string {
  let a = LIGHT[0];
  let b = LIGHT[LIGHT.length - 1];
  for (let i = 0; i < LIGHT.length - 1; i++) {
    if (p >= LIGHT[i][0] && p <= LIGHT[i + 1][0]) {
      a = LIGHT[i];
      b = LIGHT[i + 1];
      break;
    }
  }
  const span = b[0] - a[0] || 1;
  const t = Math.min(1, Math.max(0, (p - a[0]) / span));
  const c = (i: number) => Math.round(a[i] + (b[i] - a[i]) * t);
  return `rgb(${c(1)} ${c(2)} ${c(3)})`;
}

function clockLabel(p: number): string {
  const total = Math.round(START_MIN + (END_MIN - START_MIN) * p);
  const h24 = Math.floor(total / 60) % 24;
  const m = total % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${h24 < 12 ? "AM" : "PM"}`;
}

export function NightSpine() {
  const [label, setLabel] = useState(() => clockLabel(0));
  const [calls, setCalls] = useState(0);
  const [visible, setVisible] = useState(false);
  const frame = useRef(0);

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const apply = () => {
      frame.current = 0;
      const max = document.body.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

      // The ambient tint every section sits on.
      root.style.setProperty("--night", mix(p));

      setLabel(clockLabel(p));
      setCalls(Math.round(CALLS_TOTAL * p));
      // Hold it back until past the hero — a clock over the opening line
      // competes with her, and she only gets one first impression.
      // Only while the example call is on screen: after it, the counter
      // would float over unrelated sections.
      const story = document.querySelector("[data-callstory]");
      const r = story?.getBoundingClientRect();
      const inStory = !!r && r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.5;
      setVisible(window.scrollY > window.innerHeight * 0.6 && inStory);
    };

    const onScroll = () => {
      if (frame.current) return;
      frame.current = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame.current) cancelAnimationFrame(frame.current);
      root.style.removeProperty("--night");
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed left-5 bottom-5 z-50 hidden flex-col md:flex gap-1 rounded-md border border-ink-800 bg-ink-950 px-3 py-2 transition-opacity duration-500 md:left-8 md:bottom-8 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <span className="font-mono text-[0.6875rem] tracking-[0.22em] text-ink-400 tabular-nums">
        {label}
      </span>
      <span className="font-mono text-[0.6875rem] tracking-[0.22em] text-ink-400 tabular-nums">
        EXAMPLE · {String(calls).padStart(2, "0")} CALLS ANSWERED
      </span>
    </div>
  );
}

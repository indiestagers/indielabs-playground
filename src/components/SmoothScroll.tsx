"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Lenis smooth scrolling, integrated with GSAP's ticker.
 *
 * This is the module the reference sites all run and the page was missing:
 * native wheel scrolling moves in discrete steps, so a scroll-scrubbed
 * sequence advances in visible jumps no matter how well the scrub is tuned.
 * Lenis interpolates the scroll position itself, which makes the frame
 * scrub — and every other scroll-driven element — glide.
 *
 * ScrollTrigger is driven from Lenis's scroll events, and Lenis's rAF is
 * driven from GSAP's ticker so there's exactly one animation loop.
 * `lagSmoothing(0)` stops GSAP from "catching up" after a long frame, which
 * would otherwise fast-forward the scrub after a hitch.
 */
export function SmoothScroll() {
  useEffect(() => {
    // Respect the OS setting — smoothing is motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ lerp: 0.12 });
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}

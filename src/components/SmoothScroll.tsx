"use client";

import { afterIdle } from "@/lib/afterIdle";
import { useEffect } from "react";
import "lenis/dist/lenis.css";

/**
 * Lenis smooth scrolling on GSAP's ticker, plus two things every pinned page
 * needs (both were real bugs on Ember & Oak):
 *
 * 1. Keep the reader's place across resize and rotation. Pins are sized in
 *    viewport units, so after a resize the same pixel offset is a different
 *    part of the page. Before ScrollTrigger re-measures we note which
 *    top-level block is at the top of the screen and how far through it the
 *    reader is; afterwards we put them back at the same fraction.
 * 2. Deep links (`/#plans`) land after the pins exist. The browser jumps to
 *    the hash before ScrollTrigger has inserted its pin spacing, which puts
 *    the reader in the wrong section; once the first refresh is done we jump
 *    again.
 */

type Place = { el: Element; frac: number } | null;

function blocks(): Element[] {
  const main = document.getElementById("main");
  if (!main) return [];
  // A pinned section is wrapped in a pin-spacer; measure the spacer.
  return Array.from(main.children);
}

function savePlace(): Place {
  for (const el of blocks()) {
    const r = el.getBoundingClientRect();
    if (r.bottom > 0 && r.height > 0) {
      return { el, frac: Math.min(1, Math.max(0, -r.top / r.height)) };
    }
  }
  return null;
}

function headerOffset(): number {
  const v = getComputedStyle(document.documentElement).scrollPaddingTop;
  return parseFloat(v) || 0;
}

export function SmoothScroll() {
  useEffect(() => {
    // GSAP and Lenis load after first paint, not in the first-load bundle.
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const cancelIdle = afterIdle(() => {
      Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]).then(([{ default: Lenis }, { default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        cleanup = start(Lenis, gsap, ScrollTrigger);
      });
    });
    return () => {
      cancelled = true;
      cancelIdle();
      cleanup?.();
    };
  }, []);

  return null;
}

function start(
  Lenis: typeof import("lenis").default,
  gsap: typeof import("gsap").default,
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger,
): () => void {
  {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    history.scrollRestoration = "manual";

    let lenis: InstanceType<typeof Lenis> | null = null;
    let tick: ((t: number) => void) | null = null;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.14, anchors: { offset: -headerOffset() } });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis!.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const jump = (y: number) => {
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
    };

    // ---- keep place across resize ------------------------------------
    // The place is recorded continuously while reading and frozen the
    // moment the width changes. Recording it at refresh time is too late:
    // by then the browser has already reflowed at the new width and clamped
    // the scroll, so it would "restore" to the wrong spot.
    // Width is compared at each sample rather than trusted to the resize
    // event: browsers (and rotation) can fire resize before innerWidth
    // reports the new value, so the event alone misses the change.
    let place: Place = savePlace();
    let lastW = window.innerWidth;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        // Width changed and refresh hasn't run yet: keep the frozen place.
        if (window.innerWidth === lastW) place = savePlace();
      });
    };
    const onRefresh = () => {
      if (window.innerWidth === lastW || !place) {
        lastW = window.innerWidth;
        return;
      }
      lastW = window.innerWidth;
      const r = place.el.getBoundingClientRect();
      jump(window.scrollY + r.top + r.height * place.frac);
      place = savePlace();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    ScrollTrigger.addEventListener("refresh", onRefresh);

    // ---- deep links land after the pins exist -------------------------
    const hash = decodeURIComponent(window.location.hash.slice(1));
    let hashTimer = 0;
    if (hash) {
      hashTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        const target = document.getElementById(hash);
        if (!target) return;
        jump(
          window.scrollY + target.getBoundingClientRect().top - headerOffset(),
        );
      }, 120);
    }

    return () => {
      window.clearTimeout(hashTimer);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }
}

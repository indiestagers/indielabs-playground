"use client";

import { afterIdle } from "@/lib/afterIdle";
import { useEffect, type RefObject } from "react";
import type gsapType from "gsap";

/**
 * One pinned, scroll-scrubbed stage: the pattern every signature piece on
 * this site uses (Ember & Oak's lessons baked in).
 *
 * - `build(tl, el)` adds tweens to a paused timeline whose length is in
 *   "steps"; the pin length is `steps × perStep` % of the viewport.
 * - Adds `.is-live` to the element when it runs. CSS should lay the piece
 *   out as a readable static version without that class, which is what
 *   reduced-motion users and no-JS readers get.
 * - scrub 0.3: smooth but never laggy.
 */
export function useScrubStage(
  ref: RefObject<HTMLElement | null>,
  build: (
    tl: ReturnType<typeof gsapType.timeline>,
    el: HTMLElement,
    /** Initial states. Use this, not `tl.set` at time 0: GSAP reverts
     *  zero-length tweens at the timeline's start whenever the playhead
     *  lands back on 0, which blanked the first frame of every stage. */
    set: typeof gsapType.set,
  ) => void,
  { steps, perStep = 55 }: { steps: number; perStep?: number },
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let revert: (() => void) | undefined;
    let cancelled = false;
    // GSAP loads after first paint (keeps it out of the LCP path).
    const cancelIdle = afterIdle(() => {
      Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
        ([{ default: gsap }, { ScrollTrigger }]) => {
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);

          const ctx = gsap.context(() => {
            el.classList.add("is-live");
            const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
            build(tl, el, gsap.set.bind(gsap));
            // Pad so the timeline length always equals `steps`.
            if (tl.duration() < steps)
              tl.to({}, { duration: steps - tl.duration() });

            ScrollTrigger.create({
              trigger: el,
              start: "top top",
              end: () => `+=${steps * perStep}%`,
              pin: true,
              scrub: 0.3,
              animation: tl,
              invalidateOnRefresh: true,
            });
          }, el);

          revert = () => {
            ctx.revert();
            el.classList.remove("is-live");
          };
        },
      );
    });

    return () => {
      cancelled = true;
      cancelIdle();
      revert?.();
    };
    // build is defined inline by callers and is intentionally run once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, steps, perStep]);
}

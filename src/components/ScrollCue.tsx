"use client";

import { useEffect, useRef } from "react";

/**
 * "Scroll" and a down arrow at the bottom of a pinned story, the same on
 * every page. It shows while the story is locked to the screen and fades
 * once the visitor has scrolled into it. Lives inside the pinned section.
 *
 * `sticky`: the section is a sticky hero rather than a GSAP pin, so it counts
 * as locked from the start. Otherwise it only shows while the section has
 * `.is-live` (signature stages) or `data-pinned` (CallStory) set by its
 * script, so the static reduced-motion layouts never get one.
 */
export function ScrollCue({ sticky = false }: { sticky?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cue = ref.current;
    const root = cue?.closest("section");
    if (!cue || !root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let anchor: number | null = null;
    let frame = 0;
    const update = () => {
      frame = 0;
      const live = sticky || root.classList.contains("is-live") || root.hasAttribute("data-pinned");
      const top = root.getBoundingClientRect().top;
      let on = false;
      if (live && Math.abs(top) <= 1) {
        if (anchor === null) anchor = window.scrollY;
        on = window.scrollY - anchor <= 40;
      } else if (top > 1) {
        anchor = null;
      }
      cue.toggleAttribute("data-on", on);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    // The pin attaches after idle: re-check once its class lands.
    const mo = new MutationObserver(onScroll);
    mo.observe(root, { attributes: true, attributeFilter: ["class", "data-pinned"] });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sticky]);

  return (
    <div ref={ref} className="scroll-cue" aria-hidden="true">
      Scroll
      <svg width="12" height="14" viewBox="0 0 12 14" fill="none">
        <path d="M6 1v11M1.5 7.5 6 12l4.5-4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

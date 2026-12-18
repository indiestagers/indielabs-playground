"use client";

import { useEffect, useRef } from "react";
import { VERA } from "@/lib/veraMedia";

/**
 * Vera at her desk, filling the top of the receptionist card on wide screens.
 * The poster shows first; the muted loop only loads once the card is near the
 * screen, and pauses when it leaves. Reduced motion keeps the still.
 * Hidden by CSS where the card has no empty top (under 1200px).
 */
export function CardClip() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.getAttribute("src")) v.src = VERA.turn;
          void v.play().catch(() => undefined);
        } else v.pause();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <span className="lp-svc-clip" aria-hidden="true">
      <video ref={ref} poster={VERA.poster} muted loop playsInline preload="none" />
    </span>
  );
}

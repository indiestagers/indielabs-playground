"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Scroll-entry reveal: 14px of travel and a short fade, once.
 *
 * CSS transition + IntersectionObserver rather than an animation library,
 * so pages that only need reveals don't ship one in their first-load JS
 * (that was costing mobile LCP). The hidden state only applies once the
 * script has run (`.rv-armed`), so no-JS and reduced-motion readers always
 * see the content.
 */
export function Reveal({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    // Already on screen at load: leave it alone rather than flash it.
    if (r.top < window.innerHeight * 0.88) return;
    el.classList.add("rv-armed");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.classList.add("rv-in");
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="rv" style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}

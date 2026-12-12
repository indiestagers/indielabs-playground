"use client";

import { useEffect, useRef, useState } from "react";
import { afterIdle } from "@/lib/afterIdle";
import { withBase } from "@/lib/withBase";

/**
 * The empty office, phone waking up. The poster (next/image) is the paint;
 * this video only loads after the page has finished loading and the main
 * thread is idle, plays once, and holds on its last frame.
 */
export function HeroClip() {
  const ref = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Respect data saver.
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    let cancelIdle = () => {};
    const arm = () => {
      cancelIdle = afterIdle(() => setArmed(true), 1500);
    };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return () => {
      window.removeEventListener("load", arm);
      cancelIdle();
    };
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!armed || !v) return;
    v.play().catch(() => undefined);
  }, [armed]);

  if (!armed) return null;
  return (
    <video
      ref={ref}
      className="hero-clip-video"
      data-on={on ? "" : undefined}
      muted
      playsInline
      preload="auto"
      poster={withBase("/office/night-1280.jpg")}
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setOn(true)}
    >
      <source src={withBase("/office/night-clip.webm")} type="video/webm" />
      <source src={withBase("/office/night-clip.mp4")} type="video/mp4" />
    </video>
  );
}

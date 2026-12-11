"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * The pinned chapter sequence — the page's one big move.
 *
 * The section pins and scroll position scrubs through three chapters. Each
 * chapter's word is drawn TWICE at different depths with the subject layer
 * between them: a dim copy behind, and a copy in front clipped to its lower
 * portion. That sandwich is where all the depth comes from — there is no 3D
 * here, just two DOM layers and a clip-path. It is the single cheapest trick
 * in the reference sites and the one that reads as most expensive.
 *
 * `videoSrc` is the slot for the Higgsfield chapter render. When present the
 * video is *scrubbed* by scroll rather than played.
 *
 * iOS NOTE: Safari will not reliably seek a <video> on scroll. Real sites
 * solve this with a pre-extracted frame sequence painted to canvas. Until
 * those frames exist we hold the poster still on touch devices rather than
 * shipping a half-broken scrub — a frozen frame reads as intentional, a
 * stuttering one reads as broken.
 */

const CHAPTERS = [
  {
    n: "01",
    word: "Answers",
    line: "Picks up on the first ring. At 2am, on a Sunday, during your closing.",
  },
  {
    n: "02",
    word: "Qualifies",
    line: "Asks what you'd ask. Filters what you'd filter. Nothing gets through that shouldn't.",
  },
  {
    n: "03",
    word: "Books",
    line: "Straight into your calendar, with the notes already written.",
  },
];

type Props = {
  /** Chapter render, scrubbed by scroll. Falls back to a lit placeholder. */
  videoSrc?: string;
  posterSrc?: string;
};

export function ChapterScroll({ videoSrc, posterSrc }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // Respect the OS setting: no pinning, no scrub. The section then reads as
    // three stacked static chapters, which is a legitimate layout rather than
    // a degraded one.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-chapter]");
      const video = videoRef.current;
      // Touch devices can't scrub video reliably — see the note above.
      const canScrub =
        video && !window.matchMedia("(pointer: coarse)").matches;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          // One viewport of scroll per chapter, plus one to read the last.
          end: () => `+=${window.innerHeight * CHAPTERS.length}`,
          pin: true,
          scrub: 0.8,
          onUpdate: (self) => {
            const i = Math.min(
              CHAPTERS.length - 1,
              Math.floor(self.progress * CHAPTERS.length),
            );
            setActive(i);
            if (canScrub && video.duration) {
              video.currentTime = video.duration * self.progress;
            }
          },
        },
      });

      // Cross-fade the chapters. Each word also drifts slightly against the
      // subject, which is what sells the parallax between the two type layers.
      panels.forEach((panel, i) => {
        const words = panel.querySelectorAll("[data-word]");
        if (i > 0) {
          tl.fromTo(
            panel,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.35 },
            i - 0.15,
          );
        }
        tl.fromTo(
          words,
          { xPercent: 4 },
          { xPercent: -4, duration: 1, ease: "none" },
          i - 0.15,
        );
        if (i < CHAPTERS.length - 1) {
          tl.to(panel, { autoAlpha: 0, duration: 0.35 }, i + 0.7);
        }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="How it works"
      className="relative h-[100svh] w-full overflow-hidden border-t border-ink-800 bg-ink-950"
    >
      {/* ---- Subject layer (sits between the two type layers) --------- */}
      <div className="absolute inset-0 z-20 flex items-center justify-center">
        {videoSrc ? (
          <video
            ref={videoRef}
            className="hero-clip h-full w-full object-cover"
            src={videoSrc}
            poster={posterSrc}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
          />
        ) : posterSrc ? (
          // Still stands in for the chapter render. Dimmed, because the words
          // are the subject here and a full-brightness photo would win.
          <Image
            src={posterSrc}
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            priority={false}
            className="hero-clip object-cover opacity-70"
          />
        ) : (
          <div
            aria-hidden="true"
            className="h-[62vmin] w-[62vmin] rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(255,176,32,0.34),rgba(255,176,32,0.06)_45%,transparent_70%)] blur-2xl"
          />
        )}
      </div>

      {/* ---- Chapters ------------------------------------------------- */}
      {CHAPTERS.map((c, i) => (
        <div
          key={c.word}
          data-chapter
          className="absolute inset-0"
          style={{ opacity: i === 0 ? 1 : 0, visibility: i === 0 ? "visible" : "hidden" }}
        >
          {/* Behind the subject */}
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
            <span
              data-word
              className="occluded-word text-ink-100/[0.09] select-none whitespace-nowrap"
            >
              {c.word}
            </span>
          </div>

          {/* In front of the subject, clipped to its lower portion so the
              subject appears to pass through the letterforms. */}
          <div
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
            style={{ clipPath: "polygon(0 58%, 100% 58%, 100% 100%, 0 100%)" }}
          >
            <span
              data-word
              className="occluded-word text-ink-100 select-none whitespace-nowrap"
            >
              {c.word}
            </span>
          </div>

          {/* Copy */}
          <div className="absolute inset-x-0 bottom-0 z-40 px-6 pb-14 md:px-10 md:pb-16">
            <p className="eyebrow mb-3">Chapter {c.n}</p>
            <p className="max-w-md text-sm text-ink-400 md:text-base">
              {c.line}
            </p>
          </div>
        </div>
      ))}

      {/* ---- Progress rail -------------------------------------------- */}
      <div
        aria-hidden="true"
        className="absolute right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex"
      >
        {CHAPTERS.map((c, i) => (
          <span
            key={c.word}
            className={`block h-8 w-px transition-colors duration-300 ${
              i === active ? "bg-signal-500" : "bg-ink-700"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "@/content/services";
import { afterIdle } from "@/lib/afterIdle";
import { PORTRAIT_QUERY, VERA } from "@/lib/veraMedia";

// On the receptionist page the cards hand off to everything else we build.
const OTHERS = SERVICES.filter((s) => s.slug !== "ai-receptionist");

/**
 * The note she wrote, becoming the work we do.
 *
 * THE PAPER IS REAL NOW. A rendered clip continues the frozen hero frame:
 * the actual notepad on the desk lifts, turns to the lens, and grows until
 * the sheet fills the frame — generated with the scene's own lighting, so it
 * cannot look pasted-on. The clip is delivered as a JPEG frame sequence and
 * painted to a canvas indexed by scroll progress: true frame-by-frame
 * scrubbing, which also sidesteps iOS Safari's unreliable video seeking.
 *
 * PHASES ARE STRICTLY SEQUENTIAL (user call): the flight owns 0–72% of the
 * pin, then a shade covers the final frame and ONLY then do the heading and
 * cards enter. The paper and the cards are never on screen mid-flight
 * together.
 *
 * The pin is deliberately short (1.7 viewports) so the transition starts on
 * the first scroll into the section and doesn't outstay its welcome.
 *
 * The section is transparent over the sticky hero; frame 0 of the sequence
 * IS the hero's final frame, so the canvas taking over is invisible.
 */

const SEQ = VERA.sequence;
/** --color-ink-950: what the hero clip sits on. */
const INK_950 = "#050506";
/** Scroll length of the pinned sequence, in viewports. Shorter with no flight. */
const PIN_VIEWPORTS = SEQ ? 1.2 : 0.8;
/** Fraction of the pin owned by the paper flight; the rest is the cards.
 *  Without a sequence the live hero just dims, so the cards come in early. */
const FLIGHT_END = SEQ ? 0.62 : 0.18;
/** Frame files, 24fps from the 5s render (none when the look has no sequence). */
const FRAME_COUNT = SEQ?.count ?? 0;
const frameSrc = (dir: string | undefined, i: number) =>
  `${dir}/f${String(i + 1).padStart(3, "0")}.jpg`;

export function NoteToCards() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    // Reduced motion: no pin, no flight. The CSS override in globals.css
    // makes the section opaque; the never-painted canvas stays invisible and
    // the cards are simply a readable grid.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    // Same cut and crop origin as the hero clips (see .rh-hero), so frame 0
    // lands exactly on the hero's last frame.
    const portrait = Boolean(SEQ?.portraitDir) && window.matchMedia(PORTRAIT_QUERY).matches;
    const dir = portrait ? SEQ?.portraitDir : SEQ?.dir;
    const CROP_X = portrait ? 0.5 : VERA.cropX;

    // ---- Frame sequence ------------------------------------------------
    const frames: (HTMLImageElement | null)[] = Array(FRAME_COUNT).fill(null);
    let lastPainted = -1;

    const paint = (idx: number) => {
      // Paint the nearest loaded frame at or below the target, so a slow
      // network degrades to a coarser scrub instead of a blank flash.
      let use = -1;
      for (let i = idx; i >= 0; i--) {
        if (frames[i]?.complete) {
          use = i;
          break;
        }
      }
      if (use === -1 || use === lastPainted) return;
      const img = frames[use]!;
      const cw = canvas.width;
      const ch = canvas.height;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * s;
      const dh = img.naturalHeight * s;
      // Painted the way the hero clip is shown (92% over ink-950), so the
      // hand-over from the hero has no brightness step.
      ctx2d.globalAlpha = 1;
      ctx2d.fillStyle = INK_950;
      ctx2d.fillRect(0, 0, cw, ch);
      ctx2d.globalAlpha = 0.92;
      ctx2d.drawImage(img, (cw - dw) * CROP_X, (ch - dh) / 2, dw, dh);
      ctx2d.globalAlpha = 1;
      lastPainted = use;
    };

    let currentIdx = 0;
    const repaint = () => {
      lastPainted = -1;
      paint(currentIdx);
    };

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      repaint();
    };
    size();
    window.addEventListener("resize", size);

    // Frame 0 now; the other 120 (~3 MB) only after the page has loaded and
    // gone idle. Fetching them all on mount competed with the hero for
    // bandwidth and cost ~1 s of mobile LCP. The scrub starts well below the
    // fold, and `paint` already falls back to the nearest loaded frame.
    const load = (i: number) => {
      const img = new Image();
      img.src = frameSrc(dir, i);
      // When a frame lands at or below the current target, repaint so the
      // visible frame catches up.
      img.onload = () => {
        if (i <= currentIdx) repaint();
      };
      frames[i] = img;
    };
    if (FRAME_COUNT) load(0);
    let cancelIdle = () => {};
    let alive = true;
    let refresh = () => {};
    const loadRest = () => {
      cancelIdle = afterIdle(() => {
        for (let i = 1; i < FRAME_COUNT; i++) load(i);
      });
    };
    if (document.readyState === "complete") loadRest();
    else window.addEventListener("load", loadRest, { once: true });

    // ---- Scroll choreography -------------------------------------------
    const ctx = gsap.context(() => {
      const shade = root.querySelector("[data-shade]");
      const vignette = root.querySelector<HTMLElement>("[data-vignette]");
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
      const heading = root.querySelector("[data-heading]");
      // Lives in the hero, outside this context's scope — element refs
      // deliberately (gsap.context scopes selector strings to `root`).
      const heroCopy = document.querySelectorAll("[data-hero-copy]");

      gsap.set(cards, { autoAlpha: 0, yPercent: 10, scale: 0.96 });
      gsap.set(heading, { autoAlpha: 0, y: 14 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${Math.max(window.innerHeight, 600) * PIN_VIEWPORTS}`,
          pin: true,
          // Snappier than the old 0.9 — the paper should answer the wheel.
          scrub: 0.3,
          anticipatePin: 1,
          // Landing points: a flick glides to the next beat instead of
          // stranding mid-flight. This is what makes it read as
          // "scroll 1: lift · scroll 2: paper · scroll 3: cards".
          snap: {
            snapTo: SEQ ? [0, FLIGHT_END, 1] : [0, 1],
            duration: { min: 0.25, max: 0.7 },
            // Waits for the wheel to really stop, so the snap never grabs
            // the page while the reader is still scrolling.
            delay: 0.15,
            ease: "power2.inOut",
            directional: true,
            // Off, deliberately. With inertia (GSAP's default) the snap
            // predicts the landing point from scroll VELOCITY, so any brisk
            // flick from the desk overshoots the paper beat and lands on the
            // cards — measured: desk → 30% snapped straight to 100%. Without
            // it, each gesture advances exactly one beat from where it
            // actually stopped: desk → paper → cards.
            inertia: false,
          },
          // The canvas may only exist while the pin is engaged. Before that,
          // the section is still approaching from below, and a painted canvas
          // would slide a second copy of the scene up under the sticky hero —
          // the "two videos" bug. At pin start the canvas exactly overlays the
          // hero and frame 0 is identical, so appearing is invisible.
          onToggle: (self) => {
            const on = self.isActive && FRAME_COUNT;
            // Same 92% and vignette as the hero clips, so taking over
            // from the hero is invisible (no brightness step).
            canvas.style.opacity = on ? "1" : "0";
            if (vignette) vignette.style.opacity = on ? "1" : "0";
          },
          onUpdate: (self) => {
            if (!FRAME_COUNT) return;
            const p = self.progress;
            currentIdx =
              p >= FLIGHT_END
                ? FRAME_COUNT - 1
                : Math.round((p / FLIGHT_END) * (FRAME_COUNT - 1));
            paint(currentIdx);
          },
        },
      });

      // Phase 1 (0 → FLIGHT_END): the flight owns the screen. Only the
      // hero's copy gets out of the way, immediately.
      tl.to(heroCopy, { autoAlpha: 0, duration: 0.05 }, 0)
        // Phase 2 (from just before FLIGHT_END): the shade covers the
        // paper-filled frame…
        .to(
          shade,
          { autoAlpha: 0.97, ease: "power1.in", duration: 0.12 },
          FLIGHT_END - 0.02,
        )
        // …and only then the heading and cards enter. Never mid-flight.
        .to(heading, { autoAlpha: 1, y: 0, duration: 0.08 }, FLIGHT_END + 0.05)
        .to(
          cards,
          {
            autoAlpha: 1,
            yPercent: 0,
            scale: 1,
            ease: "power3.out",
            duration: 0.12,
            stagger: 0.025,
          },
          FLIGHT_END + 0.08,
        )
        // Hold the finished grid briefly before unpinning.
        .to({}, { duration: 0.08 }, 0.92);

      // Re-measure once the page settles: ScrollTrigger caches start/end on
      // init, and fonts landing late (or a momentarily-zero viewport in
      // embedded panes) would give the pin no scroll length at all.
      refresh = () => {
        if (alive) ScrollTrigger.refresh();
      };
      document.fonts?.ready.then(refresh).catch(() => undefined);
      if (document.readyState === "complete") {
        requestAnimationFrame(refresh);
      } else {
        window.addEventListener("load", refresh, { once: true });
      }
    }, root);

    return () => {
      window.removeEventListener("resize", size);
      alive = false;
      window.removeEventListener("load", loadRest);
      window.removeEventListener("load", refresh);
      cancelIdle();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      data-notecards
      aria-label="What we build"
      // Transparent by inline style so the sticky hero shows through —
      // overriding the `main > section` night background. The reduced-motion
      // rule in globals.css wins back with !important and makes it opaque.
      style={{ background: "transparent" }}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden"
    >
      {/* The paper flight, scrubbed frame-by-frame by scroll. Frame 0 is the
          hero's final frame, so this layer taking over is invisible. */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      <div
        data-vignette
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,5,6,0.85)_100%)]"
      />

      {/* Covers the paper-filled final frame before the cards enter. */}
      <div
        data-shade
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-ink-950 opacity-0"
      />

      <div className="relative z-30 mx-auto w-full max-w-6xl px-6 md:px-10">
        <div data-heading className="mb-10 md:mb-14">
          <p className="eyebrow mb-4">What we build</p>
          <h2 className="max-w-2xl font-display text-3xl leading-[1.02] font-extrabold tracking-[-0.04em] text-ink-100 md:text-5xl">
            Vera isn&apos;t the only one working late.
            <span className="accent-line font-normal text-signal-500">
              {" "}
              Four more things we build.
            </span>
          </h2>
        </div>

        {/* Four cards. On phones these stack rather than shrink — four legible
            cards in a column beats four unreadable ones in a grid. */}
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OTHERS.map((s, i) => (
            <li key={s.slug} data-card>
              <Link
                href={s.href}
                className="group flex h-full flex-col justify-between rounded-xl border border-ink-800 bg-ink-900/40 p-6 transition-colors hover:border-ink-600 md:p-7"
              >
                <span>
                  <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className="mt-4 block font-display text-xl font-bold tracking-[-0.02em] text-ink-100 md:text-2xl"
                  >
                    {s.name}
                  </span>
                  <span className="mt-3 block text-sm text-ink-400">
                    {s.summary}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="mt-8 inline-block text-ink-500 transition-transform group-hover:translate-x-1 group-hover:text-ink-100"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

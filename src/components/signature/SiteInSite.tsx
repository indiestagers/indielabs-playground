"use client";

import { useRef } from "react";
import { useScrubStage } from "@/lib/useScrubStage";
import { srcSetBase, withBase } from "@/lib/withBase";

/**
 * /websites signature: "site inside a site". A browser window tilts up into
 * view and plays back Ember & Oak (real captures of the real build) while
 * the left column explains each decision. Ends on the build's own
 * Lighthouse numbers, measured by us.
 *
 * Honesty note: Ember & Oak is a concept build for a fictional roaster. The
 * page says so; it is never presented as a client.
 */

const FRAMES = [
  { src: "hero", k: "01 · Brief", t: "A roaster that does things slowly. So the site takes its time too." },
  { src: "roast", k: "02 · Detail", t: "A single bean roasts from green to brown as you read." },
  { src: "pour", k: "03 · Signature", t: "Coffee pours and fills the screen, and the next section sits inside the cup." },
  { src: "pick", k: "04 · Shop", t: "Pick a roast and the bag turns to show it." },
  { src: "price", k: "05 · Trust", t: "Every price up front, because that's the first thing people ask." },
];

export const EO_SCORES = {
  desktop: 100,
  mobile: 95,
  note: "Lighthouse, median of three runs on our machines, Dec 2026.",
};

export function SiteInSite() {
  const ref = useRef<HTMLElement>(null);

  useScrubStage(
    ref,
    (tl, el, set) => {
      const caps = el.querySelectorAll<HTMLElement>("[data-cap]");
      const shots = el.querySelectorAll<HTMLElement>("[data-shot]");
      const win = el.querySelector<HTMLElement>("[data-window]");
      const score = el.querySelector<HTMLElement>("[data-score]");

      set(caps, { autoAlpha: 0, y: 16 });
      set(caps[0], { autoAlpha: 1, y: 0 });
      set(shots, { autoAlpha: 0 });
      set(shots[0], { autoAlpha: 1 });
      set(score, { autoAlpha: 0, y: 20 });
      const wash = el.querySelectorAll<HTMLElement>("[data-wash]");
      set(wash, { autoAlpha: 0 });
      set(wash[0], { autoAlpha: 1 });
      tl.fromTo(win, { rotateX: 14, scale: 0.92, y: 40 }, { rotateX: 0, scale: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0);

      FRAMES.forEach((_, i) => {
        if (i === 0) return;
        tl.to(caps[i - 1], { autoAlpha: 0, y: -16, duration: 0.15, ease: "power2.in" }, i - 0.2);
        tl.to(caps[i], { autoAlpha: 1, y: 0, duration: 0.2 }, i);
        // Crossfade the screens over each other; the old one stays under
        // the new one until it's covered, so the window is never empty.
        tl.to(shots[i], { autoAlpha: 1, duration: 0.3, ease: "none" }, i - 0.15);
        tl.set(shots[i - 1], { autoAlpha: 0 }, i + 0.2);
        tl.to(wash[i], { autoAlpha: 1, duration: 0.35, ease: "none" }, i - 0.15);
        tl.set(wash[i - 1], { autoAlpha: 0 }, i + 0.25);
      });
      tl.to(score, { autoAlpha: 1, y: 0, duration: 0.25 }, FRAMES.length - 0.6);
    },
    { steps: FRAMES.length + 0.3, perStep: 50 },
  );

  return (
    <section ref={ref} aria-labelledby="sis-title" className="sig sig-sis">
      {/* The room takes the color of the screen on show: a blurred wash of
          the same capture (already loaded for the window). */}
      <div className="sig-backdrop" aria-hidden="true">
        {FRAMES.map((f) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={f.src} data-wash src={withBase(`/work/ember-oak/${f.src}-m.webp`)} alt="" loading="lazy" decoding="async" className="sis-wash" />
        ))}
      </div>
      <div className="page sig-grid px-5 md:px-10">
        <div className="sig-copy">
          <p className="eyebrow mb-6">Case study · Ember &amp; Oak</p>
          <h2 id="sis-title" className="sr-only">
            How we designed Ember &amp; Oak, a concept site for a coffee roaster
          </h2>
          <ol className="sig-caps">
            {FRAMES.map((f) => (
              <li key={f.src} data-cap className="sig-cap">
                <span className="sig-cap-k">{f.k}</span>
                <span className="sig-cap-t">{f.t}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-sm text-xs text-ink-400">
            Ember &amp; Oak is a concept build for a fictional roaster, made to
            show what we do. Every screen here is captured from the real site.
          </p>
        </div>

        <div className="sis-wrap">
          <div data-window className="sis-window">
            <div className="sis-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>ember-and-oak · concept build</span>
            </div>
            <div className="sis-screen">
              {FRAMES.map((f, i) => (
                // Plain <img>: these are pre-sized captures with a small
                // variant for phones; next/image adds nothing here.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={f.src}
                  data-shot
                  src={withBase(`/work/ember-oak/${f.src}.webp`)}
                  srcSet={srcSetBase(`/work/ember-oak/${f.src}-m.webp 960w, /work/ember-oak/${f.src}.webp 1440w`)}
                  sizes="(max-width: 899px) 92vw, 50vw"
                  width={1440}
                  height={900}
                  alt={i === 0 ? "Ember & Oak home page: Roasted slow. Poured slower." : ""}
                  // First screen eager: the window must never open empty.
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="sis-shot"
                />
              ))}
            </div>
          </div>

          <div data-score className="sis-score">
            <div>
              <span className="sis-num">{EO_SCORES.desktop}</span>
              <span className="sis-lbl">Desktop</span>
            </div>
            <div>
              <span className="sis-num">{EO_SCORES.mobile}</span>
              <span className="sis-lbl">Mobile</span>
            </div>
            <p className="sis-note">{EO_SCORES.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { useScrubStage } from "@/lib/useScrubStage";
import { ScrollCue } from "@/components/ScrollCue";

/**
 * /ads signature: "auction to ring". One search, followed all the way to a
 * logged phone call. The auction step shows the real mechanic in miniature:
 * Google ranks ads on more than the bid (ad quality and relevance count), so
 * the highest bidder doesn't always win. All figures are an illustrative
 * example, and the panel says so.
 */

const STEPS = [
  { k: "Search", t: "10:14 PM. Someone types what you do." },
  { k: "Tap", t: "Your ad shows near the top. They tap Call." },
  { k: "Logged", t: "You're on a job, so Vera picks up. Where tracking allows, the call is logged with the campaign it came from." },
];


const QUERY = "water heater repair near me";

// Searcher at the center of the map; nearby businesses (illustrative).
const PINS = [
  { x: 34, y: 38, you: true },
  { x: 68, y: 30 },
  { x: 74, y: 66 },
  { x: 22, y: 70 },
];

export function AdAuction() {
  const ref = useRef<HTMLElement>(null);

  useScrubStage(
    ref,
    (tl, el, set) => {
      const q = el.querySelector<HTMLElement>("[data-query]");
      const caps = el.querySelectorAll<HTMLElement>("[data-cap]");
      const panes = el.querySelectorAll<HTMLElement>("[data-pane]");
      const typed = { n: 0 };

      set(caps, { autoAlpha: 0, y: 16 });
      set(caps[0], { autoAlpha: 1, y: 0 });
      set(panes, { autoAlpha: 0 });
      set(panes[0], { autoAlpha: 1 });

      // 0 → 1: type the query.
      tl.to(typed, {
        n: QUERY.length,
        duration: 0.7,
        ease: "none",
        onUpdate: () => {
          if (q) q.textContent = QUERY.slice(0, Math.round(typed.n));
        },
      }, 0.1);

      const swap = (i: number) => {
        tl.to(caps[i - 1], { autoAlpha: 0, y: -16, duration: 0.15, ease: "power2.in" }, i - 0.2);
        tl.to(caps[i], { autoAlpha: 1, y: 0, duration: 0.2 }, i);
      };

      // 1 → 2: the results page, your ad first, the Call button pressed.
      swap(1);
      tl.to(panes[0], { autoAlpha: 0, duration: 0.15 }, 0.85);
      tl.to(panes[1], { autoAlpha: 1, duration: 0.2 }, 1);
      tl.to(el.querySelector("[data-call]"), { "--press": 1, duration: 0.15 }, 1.5);

      // 2 → 3: ringing, then the logged call.
      swap(2);
      tl.to(panes[1], { autoAlpha: 0, duration: 0.15 }, 1.85);
      tl.to(panes[2], { autoAlpha: 1, duration: 0.2 }, 2);
      tl.from(el.querySelector("[data-logrow]"), { autoAlpha: 0, y: 10, duration: 0.25 }, 2.35);
      tl.fromTo(el.querySelector("[data-ans]"), { opacity: 1 }, { opacity: 0, duration: 0.15, immediateRender: true }, 2.35);
      tl.fromTo(el.querySelector("[data-bkd]"), { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, 2.4);
    },
    { steps: 3.4, perStep: 40 },
  );

  return (
    <section ref={ref} aria-labelledby="auction-title" className="sig sig-auction">
      <div className="sig-backdrop" aria-hidden="true" />
      <div className="page sig-grid px-5 md:px-10">
        <div className="sig-copy">
          <p className="eyebrow mb-6">Example: from search to phone call</p>
          <h2 id="auction-title" className="sr-only">
            How one Google search becomes a logged phone call
          </h2>
          <ol className="sig-caps">
            {STEPS.map((s) => (
              <li key={s.k} data-cap className="sig-cap">
                <span className="sig-cap-k">{s.k}</span>
                <span className="sig-cap-t">{s.t}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="sig-panel" aria-hidden="true">
                    <div className="auc-search">
            <span className="auc-g">⌕</span>
            <span data-query className="auc-query">
              {QUERY}
            </span>
            <span className="auc-caret" />
          </div>

          <div className="sig-panes">
            {/* While the query is typed: the neighborhood the search comes
                from, with the businesses about to bid on it. Fills the panel
                from the first frame instead of a "loading" placeholder. */}
            <div data-pane className="auc-pane auc-map">
              <span className="auc-radar" />
              {PINS.map((p, i) => (
                <span
                  key={i}
                  className={`auc-pin${p.you ? " is-you" : ""}`}
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                >
                  {p.you ? <b>You</b> : null}
                </span>
              ))}
              <p className="auc-map-cap">
                <span className="shift-live" />
                4 local businesses want this search
              </p>
            </div>

            <div data-pane className="auc-pane">
              <div className="auc-ad">
                <span className="ex-tag auc-ex">Example</span>
                <p className="auc-ad-tag">Sponsored</p>
                <p className="auc-ad-title">Your Plumbing Co. · Open 24/7</p>
                <p className="auc-ad-desc">Water heater repair, next-day visits. Licensed, insured, 4.9★</p>
                <span data-call className="auc-call">
                  Call
                </span>
              </div>
              <div className="auc-organic">
                <i />
                <i />
                <i />
              </div>
            </div>

            <div data-pane className="auc-pane">
              <div className="auc-ring">
                <span className="shift-live" />
                <span className="auc-ring-t"><span data-ans>Vera · answering</span><span data-bkd>Booked by Vera</span></span>
              </div>
              <div data-logrow className="auc-log">
                <span>10:14 PM</span>
                <span>“{QUERY}”</span>
                <span className="auc-log-ok">Booked · 8:00 AM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ScrollCue />
    </section>
  );
}

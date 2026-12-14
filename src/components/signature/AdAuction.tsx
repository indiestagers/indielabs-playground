"use client";

import { useRef } from "react";
import { useScrubStage } from "@/lib/useScrubStage";

/**
 * /ads signature: "auction to ring". One search, followed all the way to a
 * logged phone call. The auction step shows the real mechanic in miniature:
 * Google ranks ads on more than the bid (ad quality and relevance count), so
 * the highest bidder doesn't always win. All figures are an illustrative
 * example, and the panel says so.
 */

const STEPS = [
  { k: "Search", t: "10:14 PM. Someone types what you do." },
  {
    k: "Auction",
    t: "Google runs an auction in a fraction of a second. The biggest bid doesn't automatically win; a relevant ad and a good page count too.",
  },
  { k: "Tap", t: "In this example, your ad wins the top spot. They tap Call." },
  { k: "Logged", t: "Vera answers. The call is logged with the search that paid for it." },
];

const BIDDERS = [
  { name: "You", bid: "$11.40", q: "High", rank: 0.94, you: true },
  { name: "Competitor", bid: "$14.10", q: "Low", rank: 0.71 },
  { name: "Competitor", bid: "$9.80", q: "Medium", rank: 0.58 },
  { name: "Competitor", bid: "$7.25", q: "Medium", rank: 0.44 },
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
      const bars = el.querySelectorAll<HTMLElement>("[data-bar]");
      const rows = el.querySelectorAll<HTMLElement>("[data-bidder]");
      const typed = { n: 0 };

      set(caps, { autoAlpha: 0, y: 16 });
      set(caps[0], { autoAlpha: 1, y: 0 });
      set(panes, { autoAlpha: 0 });
      set(panes[0], { autoAlpha: 1 });
      set(bars, { scaleX: 0 });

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

      // 1 → 2: auction bars race; "You" ends on top despite a lower bid.
      swap(1);
      tl.to(panes[0], { autoAlpha: 0, duration: 0.15 }, 0.85);
      tl.to(panes[1], { autoAlpha: 1, duration: 0.2 }, 1);
      bars.forEach((b, i) => {
        tl.to(b, { scaleX: Number(b.dataset.rank), duration: 0.55, ease: "power3.out" }, 1.15 + i * 0.04);
      });
      tl.to(rows[0], { "--win": 1, duration: 0.2 }, 1.7);

      // 2 → 3: the results page, your ad first, the Call button pressed.
      swap(2);
      tl.to(panes[1], { autoAlpha: 0, duration: 0.15 }, 1.85);
      tl.to(panes[2], { autoAlpha: 1, duration: 0.2 }, 2);
      tl.to(el.querySelector("[data-call]"), { "--press": 1, duration: 0.15 }, 2.5);

      // 3 → 4: ringing, then the logged call.
      swap(3);
      tl.to(panes[2], { autoAlpha: 0, duration: 0.15 }, 2.85);
      tl.to(panes[3], { autoAlpha: 1, duration: 0.2 }, 3);
      tl.from(el.querySelector("[data-logrow]"), { autoAlpha: 0, y: 10, duration: 0.25 }, 3.35);
    },
    { steps: 4.4, perStep: 40 },
  );

  return (
    <section ref={ref} aria-labelledby="auction-title" className="sig sig-auction">
      <div className="sig-backdrop" aria-hidden="true" />
      <div className="page sig-grid px-5 md:px-10">
        <div className="sig-copy">
          <p className="eyebrow mb-6">From search to phone call</p>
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
          <p className="sig-panel-note">Example. Made-up figures.</p>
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
                4 local businesses bidding on this search
              </p>
            </div>

            <div data-pane className="auc-pane">
              <div className="auc-head">
                <span>Advertiser</span>
                <span>Bid</span>
                <span>Quality</span>
              </div>
              {BIDDERS.map((b, i) => (
                <div key={i} data-bidder className={`auc-row${b.you ? " is-you" : ""}`}>
                  <div className="auc-row-top">
                    <span>{b.name}</span>
                    <span>{b.bid}</span>
                    <span>{b.q}</span>
                  </div>
                  <span className="auc-track">
                    <span data-bar data-rank={b.rank} className="auc-bar" style={{ ["--rank" as string]: b.rank }} />
                  </span>
                </div>
              ))}
              <p className="auc-foot">Google weighs your bid, ad quality and more. A better ad can win for less.</p>
            </div>

            <div data-pane className="auc-pane">
              <div className="auc-ad">
                <p className="auc-ad-tag">Sponsored</p>
                <p className="auc-ad-title">Your Plumbing Co. · Open 24/7</p>
                <p className="auc-ad-desc">Same-night water heater repair. Licensed, insured, 4.9★</p>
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
                <span>Vera · answering</span>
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
    </section>
  );
}

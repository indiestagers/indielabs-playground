"use client";

import { useRef } from "react";
import { useScrubStage } from "@/lib/useScrubStage";

/**
 * /crm signature: "the pipeline that chases itself". Five leads from five
 * places run along the same track (New → Contacted → Quoted → Booked). Most
 * stall at Quoted, as they do in real life; a scheduled nudge goes out and
 * they move again. One says no, and the board says so honestly.
 */

const STAGES = ["New", "Contacted", "Quoted", "Booked"];

const LEADS = [
  { name: "Dana R.", src: "Missed call", nudge: "Still want Thursday?", end: 1 },
  { name: "Marcus T.", src: "Website form", nudge: "Your quote, one tap to book", end: 0.66, wait: true },
  { name: "Priya S.", src: "Google ad", nudge: null, end: 1 },
  { name: "Joe L.", src: "Business Profile", nudge: "Checking in on the estimate", end: 0.66, wait: true },
  { name: "Alan K.", src: "Referral", nudge: "Any questions on the quote?", end: 0.66, no: true },
];

const STEPS = [
  { k: "In", t: "Leads arrive from everywhere: calls, forms, ads, your Google profile." },
  { k: "Stall", t: "Most of them go quiet after the quote. Nobody has time to chase." },
  { k: "Nudge", t: "Each one gets a follow-up on a schedule you approved. Friendly, short, sent from your number." },
  { k: "Done", t: "Some book, some need more time, some say no. You can see where each one stands." },
];

export function PipelineChase() {
  const ref = useRef<HTMLElement>(null);

  useScrubStage(
    ref,
    (tl, el, set) => {
      const caps = el.querySelectorAll<HTMLElement>("[data-cap]");
      const rows = el.querySelectorAll<HTMLElement>("[data-lead]");
      const nudges = el.querySelectorAll<HTMLElement>("[data-nudge]");
      const ends = el.querySelectorAll<HTMLElement>("[data-end]");

      set(caps, { autoAlpha: 0, y: 16 });
      set(caps[0], { autoAlpha: 1, y: 0 });
      set(rows, { "--p": 0 });
      set(nudges, { autoAlpha: 0, scale: 0.9 });
      set(ends, { autoAlpha: 0 });

      const swap = (i: number) => {
        tl.to(caps[i - 1], { autoAlpha: 0, y: -16, duration: 0.15, ease: "power2.in" }, i - 0.2);
        tl.to(caps[i], { autoAlpha: 1, y: 0, duration: 0.2 }, i);
      };

      // 0 → 1: the leads are on the board from the first frame (an empty
      // pipeline is an empty screen); each pulses once as it "arrives".
      rows.forEach((r, i) =>
        tl.fromTo(r, { "--arrive": 1 }, { "--arrive": 0, duration: 0.35, ease: "power1.out" }, 0.1 + i * 0.1),
      );
      // 1 → 2: everyone moves to Quoted (one books straight away), then stalls.
      swap(1);
      rows.forEach((r, i) => {
        const fast = LEADS[i].nudge === null;
        tl.to(r, { "--p": fast ? 1 : 0.66, duration: 0.6, ease: "power1.inOut" }, 1.05 + i * 0.05);
      });
      // 2 → 3: nudges go out.
      swap(2);
      nudges.forEach((n, i) => tl.to(n, { autoAlpha: 1, scale: 1, duration: 0.2 }, 2.05 + i * 0.1));
      // 3 → 4: they move, or close.
      swap(3);
      rows.forEach((r, i) => {
        if (LEADS[i].nudge === null) return;
        tl.to(r, { "--p": LEADS[i].end, duration: 0.45, ease: "power2.inOut" }, 3.05 + i * 0.06);
      });
      tl.to(nudges, { autoAlpha: 0, duration: 0.15 }, 3.05);
      ends.forEach((e, i) => tl.to(e, { autoAlpha: 1, duration: 0.2 }, 3.4 + i * 0.05));
    },
    { steps: 4.4, perStep: 40 },
  );

  return (
    <section ref={ref} aria-labelledby="pipe-title" className="sig sig-pipe">
      <div className="sig-backdrop" aria-hidden="true" />
      <div className="page sig-grid px-5 md:px-10">
        <div className="sig-copy">
          <p className="eyebrow mb-6">Example: five leads, followed up</p>
          <h2 id="pipe-title" className="sr-only">
            How leads move from first contact to booked, with automatic follow-up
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

        <div className="sig-panel pipe-panel" aria-hidden="true">
          <p className="sig-panel-note">Example. Made-up leads and outcomes.</p>
          <div className="pipe-stages">
            {STAGES.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <ul className="pipe-rows">
            {LEADS.map((l) => (
              <li
                key={l.name}
                data-lead
                className="pipe-row"
                style={{ ["--p" as string]: l.end }}
              >
                <div className="pipe-who">
                  <span>{l.name}</span>
                  <span className="pipe-src">{l.src}</span>
                </div>
                <div className="pipe-track">
                  <span className="pipe-fill" />
                  <span className="pipe-dot" />
                  {l.nudge ? (
                    <span data-nudge className="pipe-nudge">
                      {l.nudge}
                    </span>
                  ) : null}
                </div>
                <span data-end className={`pipe-end${l.no || l.wait ? " is-no" : ""}`}>
                  {l.no ? "Said no · closed" : l.wait ? "Still deciding" : "Booked"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

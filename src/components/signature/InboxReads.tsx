"use client";

import { useRef } from "react";
import { useScrubStage } from "@/lib/useScrubStage";

/**
 * /automations signature: "the inbox that reads itself". A pile of overnight
 * email sorts itself down to the three things that need the owner, then a
 * question asked of the business's own files comes back with an answer and
 * the document it came from. Contents are illustrative.
 */

const MAIL = [
  { from: "Ortiz, Ana", subj: "Question about invoice #1193", keep: true },
  { from: "Supply Co.", subj: "Your weekly deals are here" },
  { from: "Google", subj: "Security alert for your account" },
  { from: "Ridgeline Supply", subj: "Approve Saturday's order?", keep: true },
  { from: "Newsletter", subj: "10 tips for spring marketing" },
  { from: "Bank", subj: "Your statement is ready" },
  { from: "Google Reviews", subj: "2 new reviews for your business", keep: true },
  { from: "Software Co.", subj: "Your trial ends in 3 days" },
  { from: "Calendar", subj: "Reminder: van service Friday" },
  { from: "LinkedIn", subj: "You appeared in 9 searches" },
];

const STEPS = [
  { k: "01 · 6:00 AM", t: "Forty-seven emails came in overnight." },
  { k: "02 · Sort", t: "Most of it can wait, so it does." },
  { k: "03 · Summary", t: "Three things need you. That's the one email you read." },
  { k: "04 · Ask", t: "Ask your own files a question. Get the answer and the page it came from." },
];

const Q = "What did we charge the Ortiz job last spring?";

// Same split as the summary email's footer.
const FILED = [
  { name: "promotions", n: 31 },
  { name: "receipts", n: 9 },
  { name: "notifications", n: 4 },
];

// Where the answer is looked up (illustrative counts).
const SOURCES = [
  { name: "Invoices", n: "1,284 files", hit: true },
  { name: "Email", n: "9,402 threads" },
  { name: "Quotes", n: "211 files" },
  { name: "Job notes", n: "64 docs" },
];

export function InboxReads() {
  const ref = useRef<HTMLElement>(null);

  useScrubStage(
    ref,
    (tl, el, set) => {
      const caps = el.querySelectorAll<HTMLElement>("[data-cap]");
      const rows = el.querySelectorAll<HTMLElement>("[data-mail]");
      const drop = el.querySelectorAll<HTMLElement>("[data-mail]:not([data-keep])");
      const keep = el.querySelectorAll<HTMLElement>("[data-mail][data-keep]");
      const panes = el.querySelectorAll<HTMLElement>("[data-pane]");
      const q = el.querySelector<HTMLElement>("[data-q]");
      const ans = el.querySelector<HTMLElement>("[data-answer]");
      const typed = { n: 0 };

      set(caps, { autoAlpha: 0, y: 16 });
      set(caps[0], { autoAlpha: 1, y: 0 });
      set(panes, { autoAlpha: 0 });
      set(panes[0], { autoAlpha: 1 });
      set(ans, { autoAlpha: 0, y: 10 });
      set(el.querySelectorAll("[data-filed] > *"), { autoAlpha: 0 });
      // The overnight mail is in the panel from the first frame; it settles
      // in with a small lift rather than appearing from nothing.
      tl.fromTo(rows, { y: 6 }, { y: 0, stagger: 0.03, duration: 0.2 }, 0.05);

      const swap = (i: number) => {
        tl.to(caps[i - 1], { autoAlpha: 0, y: -16, duration: 0.15, ease: "power2.in" }, i - 0.2);
        tl.to(caps[i], { autoAlpha: 1, y: 0, duration: 0.2 }, i);
      };

      // 1 → 2: the noise falls away.
      swap(1);
      tl.to(drop, { autoAlpha: 0, x: 40, height: 0, paddingBlock: 0, marginBlock: 0, stagger: 0.03, duration: 0.3, ease: "power2.in" }, 1.05);
      tl.to(keep, { "--hot": 1, duration: 0.2 }, 1.45);
      tl.fromTo(
        el.querySelectorAll("[data-filed] > *"),
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.25, immediateRender: false },
        1.35,
      );

      // 2 → 3: the summary email.
      swap(2);
      tl.to(panes[0], { autoAlpha: 0, duration: 0.15 }, 1.85);
      tl.to(panes[1], { autoAlpha: 1, duration: 0.2 }, 2);

      // 3 → 4: ask a question.
      swap(3);
      tl.to(panes[1], { autoAlpha: 0, duration: 0.15 }, 2.85);
      tl.to(panes[2], { autoAlpha: 1, duration: 0.2 }, 3);
      tl.to(typed, {
        n: Q.length,
        duration: 0.45,
        ease: "none",
        onUpdate: () => {
          if (q) q.textContent = Q.slice(0, Math.round(typed.n));
        },
      }, 3.05);
      tl.to(ans, { autoAlpha: 1, y: 0, duration: 0.2 }, 3.55);
      tl.to(el.querySelector("[data-hit]"), { "--hot": 1, duration: 0.2 }, 3.5);
    },
    { steps: 4.3, perStep: 55 },
  );

  return (
    <section ref={ref} aria-labelledby="inbox-title" className="sig sig-inbox">
      <div className="sig-backdrop" aria-hidden="true" />
      <div className="page sig-grid px-5 md:px-10">
        <div className="sig-copy">
          <p className="eyebrow mb-6">The inbox that reads itself</p>
          <h2 id="inbox-title" className="sr-only">
            How the email summary and document answers work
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
          <p className="sig-panel-note">Example inbox · contents illustrative</p>
          <div className="sig-panes">
            <div data-pane className="inb-pane">
              <div className="inb-head">
                <span>Inbox</span>
                <span className="shift-count">47</span>
              </div>
              <ul className="inb-list">
                {MAIL.map((m) => (
                  <li key={m.subj} data-mail data-keep={m.keep ? "" : undefined} className="inb-row">
                    <span className="inb-from">{m.from}</span>
                    <span className="inb-subj">{m.subj}</span>
                  </li>
                ))}
              </ul>
              {/* Where the rest went: fills the space the noise leaves. */}
              <div data-filed className="inb-filed">
                {FILED.map((f) => (
                  <span key={f.name} className="inb-pile">
                    <b>{f.n}</b> {f.name}
                  </span>
                ))}
              </div>
            </div>

            <div data-pane className="inb-pane">
              <div className="inb-mail">
                <p className="inb-mail-from">Your morning summary · 6:00 AM</p>
                <p className="inb-mail-h">Three things need you today</p>
                <ol className="shift-list">
                  <li>Reply to Ana Ortiz: she&apos;s asking about the second line on invoice #1193.</li>
                  <li>Approve Saturday&apos;s supply order ($612). One tap to confirm.</li>
                  <li>Two new five-star reviews. Draft replies are ready to send.</li>
                </ol>
                <p className="inb-mail-foot">44 others filed: 31 promotions, 9 receipts, 4 notifications.</p>
              </div>
            </div>

            <div data-pane className="inb-pane">
              <div className="inb-ask">
                <span className="auc-g">⌕</span>
                <span data-q className="inb-q">
                  {Q}
                </span>
                <span className="auc-caret" />
              </div>
              <ul className="inb-src">
                {SOURCES.map((src) => (
                  <li key={src.name} data-hit={src.hit ? "" : undefined} className="inb-src-row">
                    <span>{src.name}</span>
                    <span>{src.n}</span>
                  </li>
                ))}
              </ul>
              <div data-answer className="inb-answer">
                <p className="inb-answer-a">$4,280, invoiced April 12 and paid on the 26th.</p>
                <p className="inb-cite">Source: Invoices / 2026 / Ortiz-1193.pdf, page 1</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

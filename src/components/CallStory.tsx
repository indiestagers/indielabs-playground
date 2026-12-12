"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "@/content/services";
import { WorkOrder } from "@/components/WorkOrder";

// On the receptionist page the cards hand off to everything else we build.
const OTHERS = SERVICES.filter((s) => s.slug !== "ai-receptionist");

/**
 * One call becoming one booked job, told by scroll over the live robot.
 *
 * Three beats inside one pin, scrubbed, never snapped:
 *   1. the call: a call chip, then the transcript line by line. While a Vera
 *      line is the newest one, the waveform by her name moves: that is what
 *      makes the robot behind it read as the one talking.
 *   2. the close: the transcript gives way to a paper work order, and the
 *      black-ink BOOKED stamp lands.
 *   3. the owner's morning: a phone notification, then tonight's tally
 *      counting up.
 * Then a shade covers the scene and the heading and cards come in.
 *
 * The robot's B loop (the sticky hero) stays on screen throughout, dimmed.
 * Everything here animates transform and opacity only; the waveform is CSS
 * keyframes that run only on the live line.
 *
 * The call is an illustration and is labelled "Example call".
 */

/** Scroll length of the pin, in viewports. The story owns STORY_END of it. */
const PIN_VIEWPORTS = 2;
const STORY_END = 0.74;
/** When each transcript line lands (timeline progress). */
const LINE_AT = [0.07, 0.13, 0.19, 0.25];
const TRANSCRIPT_END = 0.31;

const LINES: { who: "caller" | "vera"; text: string }[] = [
  { who: "caller", text: "My AC quit. Can anyone come tomorrow?" },
  { who: "vera", text: "Yes. I have Thursday at 10 or 2. Which works?" },
  { who: "caller", text: "Ten." },
  { who: "vera", text: "Booked. You'll get a text with your tech's name." },
];

/** Tonight's tally. These are also the server-rendered (final) values. */
const TALLY = { answered: 11, booked: 3, missed: 0 };

export function CallStory() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // Reduced motion: no pin. globals.css lays the story out as a static
    // transcript plus the ticket, above a normal card grid.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    let alive = true;
    let refresh = () => {};

    const ctx = gsap.context(() => {
      const q = <T extends Element = HTMLElement>(sel: string) =>
        root.querySelector<T>(sel);
      const dim = q("[data-dim]");
      const scrim = q("[data-scrim]");
      const shade = q("[data-shade]");
      const story = q("[data-story]");
      const label = q("[data-example]");
      const chip = q("[data-chip]");
      const transcript = q("[data-transcript]");
      const lines = gsap.utils.toArray<HTMLElement>("[data-line]", root);
      const ticket = q("[data-ticket]");
      const stamp = q("[data-stamp]");
      const accent = q("[data-accent]");
      const notif = q("[data-notif]");
      const tally = q("[data-tally]");
      const nums = gsap.utils.toArray<HTMLElement>("[data-n]", root);
      const heading = q("[data-heading]");
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root);
      // Lives in the hero, outside this context's scope: element refs.
      const heroCopy = document.querySelectorAll("[data-hero-copy]");

      gsap.set([label, chip, ...lines, ticket, accent, notif, tally], { autoAlpha: 0 });
      gsap.set([chip, ...lines], { y: 14 });
      gsap.set(ticket, { y: 28, scale: 0.94 });
      gsap.set(stamp, { autoAlpha: 0, scale: 1.9 });
      gsap.set(notif, { y: -28 });
      gsap.set(tally, { y: 10 });
      gsap.set(cards, { autoAlpha: 0, yPercent: 10, scale: 0.96 });
      gsap.set(heading, { autoAlpha: 0, y: 14 });
      nums.forEach((n) => (n.textContent = "0"));

      // The newest Vera line "speaks" (its waveform runs) until the next
      // line lands or the transcript gives way to the ticket.
      let live = -1;
      const setLive = (p: number) => {
        let idx = -1;
        if (p < TRANSCRIPT_END) {
          for (let i = 0; i < LINE_AT.length; i++) if (p >= LINE_AT[i]) idx = i;
        }
        if (idx === live) return;
        lines[live]?.classList.remove("is-live");
        live = idx;
        lines[live]?.classList.add("is-live");
      };

      const counter = { v: 0 };
      let shown = -1;
      const count = () => {
        const v = Math.round(counter.v * 100);
        if (v === shown) return;
        shown = v;
        const f = counter.v;
        nums[0].textContent = String(Math.round(TALLY.answered * f));
        nums[1].textContent = String(Math.round(TALLY.booked * f));
        nums[2].textContent = String(Math.round(TALLY.missed * f));
      };

      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        onUpdate: () => setLive(tl.progress()),
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${Math.max(window.innerHeight, 600) * PIN_VIEWPORTS}`,
          pin: true,
          scrub: 0.3,
          anticipatePin: 1,
        },
      });

      // ---- Beat 1: the call ----------------------------------------------
      tl.to(heroCopy, { autoAlpha: 0, duration: 0.03 }, 0)
        .to(dim, { autoAlpha: 0.3, duration: 0.04 }, 0)
        .to(scrim, { autoAlpha: 1, duration: 0.04 }, 0)
        .to([label, chip], { autoAlpha: 1, y: 0, duration: 0.03, stagger: 0.01 }, 0.02);
      lines.forEach((l, i) => tl.to(l, { autoAlpha: 1, y: 0, duration: 0.035 }, LINE_AT[i]));

      // ---- Beat 2: the close -----------------------------------------------
      tl.to(
        [chip, transcript],
        { autoAlpha: 0, y: -18, scaleY: 0.92, transformOrigin: "50% 0%", ease: "power2.in", duration: 0.04 },
        TRANSCRIPT_END,
      )
        .to(ticket, { autoAlpha: 1, y: 0, scale: 1, duration: 0.05 }, TRANSCRIPT_END + 0.025)
        .to(stamp, { autoAlpha: 0.88, scale: 1, ease: "power4.in", duration: 0.025 }, 0.39)
        .to(accent, { autoAlpha: 1, duration: 0.03 }, 0.42);

      // ---- Beat 3: the owner's morning ---------------------------------
      tl.to([ticket, accent], { autoAlpha: 0, y: -24, scale: 0.94, ease: "power2.in", duration: 0.04 }, 0.49)
        .to(notif, { autoAlpha: 1, y: 0, ease: "power3.out", duration: 0.05 }, 0.51)
        .to(tally, { autoAlpha: 1, y: 0, duration: 0.03 }, 0.56)
        .to(counter, { v: 1, ease: "none", duration: 0.11, onUpdate: count }, 0.57);

      // ---- Hand-off to the cards -----------------------------------------
      tl.to(story, { autoAlpha: 0, duration: 0.04 }, STORY_END)
        .to(shade, { autoAlpha: 0.97, ease: "power1.in", duration: 0.06 }, STORY_END)
        .to(heading, { autoAlpha: 1, y: 0, duration: 0.05 }, STORY_END + 0.06)
        .to(
          cards,
          { autoAlpha: 1, yPercent: 0, scale: 1, ease: "power3.out", duration: 0.08, stagger: 0.02 },
          STORY_END + 0.08,
        )
        // Hold the finished grid briefly before unpinning.
        .to({}, { duration: 0.04 }, 0.96);

      // ScrollTrigger caches start/end on init; re-measure once fonts and
      // the page have settled.
      refresh = () => {
        if (alive) ScrollTrigger.refresh();
      };
      document.fonts?.ready.then(refresh).catch(() => undefined);
      if (document.readyState === "complete") requestAnimationFrame(refresh);
      else window.addEventListener("load", refresh, { once: true });
    }, root);

    return () => {
      alive = false;
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      data-notecards
      aria-label="An example call, and what we build"
      // Transparent so the sticky hero (the robot) shows through. The
      // reduced-motion rule in globals.css makes it opaque again.
      style={{ background: "transparent" }}
      className="cs relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden"
    >
      <div data-dim aria-hidden="true" className="cs-layer bg-ink-950" />
      <div data-scrim aria-hidden="true" className="cs-layer cs-scrim" />
      <div data-shade aria-hidden="true" className="cs-layer z-20 bg-ink-950" />

      {/* ---- The call -------------------------------------------------- */}
      <div data-story className="cs-story">
        <div className="cs-col">
          <p data-example className="cs-example">
            Example call · answered by Vera, AI assistant
          </p>

          <div className="cs-stack">
            <div className="cs-beat">
              <p data-chip className="cs-chip">
                <span className="shift-live" aria-hidden="true" />
                Incoming call · 9:42 PM · Mike, Overland Park
              </p>
              <ol data-transcript className="cs-lines">
                {LINES.map((l) => (
                  <li key={l.text} data-line className={`cs-line cs-${l.who}`}>
                    <span className="cs-who">
                      {l.who === "vera" ? "Vera" : "Caller"}
                      {l.who === "vera" && (
                        <span className="cs-wave" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                        </span>
                      )}
                    </span>
                    <span className="cs-said">{l.text}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div data-ticket className="cs-beat cs-ticket">
              <WorkOrder
                business="Booked by Vera · 9:44 PM"
                no="0412"
                lines={[
                  "“My AC quit. Can anyone come tomorrow?”",
                  "AC repair · Thu 10:00 AM",
                  "Mike A. · Overland Park",
                  "Deposit $49 paid",
                ]}
                stamp="Booked"
              />
              <p data-accent className="accent-line cs-accent text-signal-500">
                Booked while the owner slept.
              </p>
            </div>

            <div className="cs-beat cs-morning">
              <div data-notif className="cs-notif">
                <span className="cs-app" aria-hidden="true">
                  <span />
                </span>
                <span className="cs-notif-body">
                  <span className="cs-notif-head">
                    <b>Indielabs</b>
                    <span>7:02 AM</span>
                  </span>
                  <span className="cs-notif-text">3 new jobs booked overnight · $1,240</span>
                </span>
              </div>
              <p data-tally className="cs-tally">
                Tonight: <b data-n>{TALLY.answered}</b> calls answered ·{" "}
                <b data-n>{TALLY.booked}</b> booked · <b data-n>{TALLY.missed}</b> missed
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ---- What we build ----------------------------------------------- */}
      <div className="cs-cards relative z-30 mx-auto w-full max-w-6xl px-6 pt-24 pb-10 md:px-10 md:py-0">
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

        {/* Four cards. On phones these stack rather than shrink. */}
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OTHERS.map((s, i) => (
            <li key={s.slug} data-card>
              <Link
                href={s.href}
                className="group flex h-full flex-col justify-between rounded-xl border border-ink-800 bg-ink-900/40 p-6 transition-colors hover:border-ink-600 md:p-7"
              >
                <span>
                  <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-4 block font-display text-xl font-bold tracking-[-0.02em] text-ink-100 md:text-2xl">
                    {s.name}
                  </span>
                  <span className="mt-3 block text-sm text-ink-400">{s.summary}</span>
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

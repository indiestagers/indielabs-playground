"use client";

import { useEffect, useRef } from "react";
import { EXAMPLE_CALL as EC } from "@/content/homePage";
import { WorkOrder } from "@/components/WorkOrder";
import { afterLoad, nextTask } from "@/lib/afterLoad";
import { scrollLibs } from "@/lib/scrollLibs";

/**
 * The home page's one scroll moment: phone rings → Vera answers → job booked
 * → the owner gets a text. Four beats in one short pin (PIN_VIEWPORTS),
 * scrubbed, never snapped.
 *
 * Server markup is the static version: four labelled panels in a grid. That
 * is what no-JS and reduced-motion readers get. With motion on, the section
 * is "armed" (`.ec-on`) before the reader reaches it: the panels stack in one
 * stage and the step list on the left tracks the active beat. Arming only
 * happens while the section is below the fold, so it never shifts what the
 * reader is looking at.
 *
 * Only transform and opacity animate; the active step is a class flip when
 * the beat index changes, not every frame.
 */

/** Scroll length of the pin, in viewports. */
const PIN_VIEWPORTS = 1.6;
const BEATS = 4;

export function ExampleCall() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revert: (() => void) | undefined;
    const ready = scrollLibs();
    const cancelIdle = afterLoad(() => {
      ready.then(async ([{ default: gsap }, { ScrollTrigger }]) => {
        await nextTask();
        if (cancelled) return;
        // Already in view (deep link, reload mid-page): stay static rather
        // than rearrange the section under the reader.
        if (root.getBoundingClientRect().top < window.innerHeight) return;
        gsap.registerPlugin(ScrollTrigger);
        root.classList.add("ec-on");

        const beats = gsap.utils.toArray<HTMLElement>("[data-beat]", root);
        const steps = gsap.utils.toArray<HTMLElement>("[data-step]", root);
        const ticks = gsap.utils.toArray<HTMLElement>("[data-tick]", root);
        const lines = gsap.utils.toArray<HTMLElement>("[data-say]", root);
        const stamp = root.querySelector<HTMLElement>("[data-stamp]");

        let active = -1;
        const setActive = (p: number) => {
          const i = Math.min(BEATS - 1, Math.floor(p * BEATS + 0.1));
          if (i === active) return;
          steps[active]?.classList.remove("is-on");
          ticks[active]?.classList.remove("is-on");
          active = i;
          steps[i]?.classList.add("is-on");
          for (let t = 0; t < ticks.length; t++) ticks[t].classList.toggle("is-done", t <= i);
        };

        const ctx = gsap.context(() => {
          gsap.set(beats.slice(1), { autoAlpha: 0, y: 16 });
          gsap.set(lines, { autoAlpha: 0, y: 10 });
          gsap.set(stamp, { autoAlpha: 0, scale: 1.8 });

          const tl = gsap.timeline({
            defaults: { ease: "power2.out", duration: 0.3 },
            onUpdate: () => setActive(tl.progress()),
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * PIN_VIEWPORTS)}`,
              pin: true,
              scrub: 0.3,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          for (let i = 1; i < BEATS; i++) {
            tl.to(beats[i - 1], { autoAlpha: 0, y: -12, duration: 0.25 }, i - 0.15).to(
              beats[i],
              { autoAlpha: 1, y: 0, duration: 0.3 },
              i,
            );
          }
          // Inside beat 2: the conversation, line by line.
          lines.forEach((l, k) => tl.to(l, { autoAlpha: 1, y: 0, duration: 0.2 }, 1.15 + k * 0.25));
          // Inside beat 3: the stamp lands.
          tl.to(stamp, { autoAlpha: 1, scale: 1, duration: 0.15, ease: "power3.in" }, 2.4);
          // Hold the last beat for a moment before the pin lets go.
          tl.to({}, { duration: 0.6 }, 3.4);
          setActive(0);
        }, root);

        revert = () => {
          ctx.revert();
          root.classList.remove("ec-on");
        };
      });
    });

    return () => {
      cancelled = true;
      cancelIdle();
      revert?.();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="example"
      aria-labelledby="example-title"
      className="ec border-t border-ink-800"
    >
      <div className="ec-inner page px-5 md:px-10">
        <div className="ec-copy">
          <p className="eyebrow mb-5">{EC.eyebrow}</p>
          <h2 id="example-title" className="h-display ec-title">
            {EC.title}
          </h2>
          <div className="ec-ticks" aria-hidden="true">
            {EC.steps.map((s) => (
              <span key={s.label} data-tick />
            ))}
          </div>
          <ol className="ec-steps">
            {EC.steps.map((s) => (
              <li key={s.label} data-step>
                <span className="ec-at">{s.at}</span>
                <span>{s.label}</span>
              </li>
            ))}
          </ol>
          <p className="ec-note">{EC.note}</p>
        </div>

        <div className="ec-stage">
          <figure data-beat className="ec-beat">
            <figcaption className="ec-cap">1 · {EC.steps[0].label}</figcaption>
            <div className="ec-card ec-ring">
              <span className="ec-ring-dot" aria-hidden="true" />
              <p className="ec-small">Incoming call · {EC.steps[0].at}</p>
              <p className="ec-big">{EC.caller}</p>
            </div>
          </figure>

          <figure data-beat className="ec-beat">
            <figcaption className="ec-cap">2 · {EC.steps[1].label}</figcaption>
            <div className="ec-card ec-talk">
              {EC.lines.map((l) => (
                <p key={l.text} data-say className={l.who === "Vera" ? "is-vera" : undefined}>
                  <span className="ec-who">{l.who}</span>
                  {l.text}
                </p>
              ))}
            </div>
          </figure>

          <figure data-beat className="ec-beat">
            <figcaption className="ec-cap">3 · {EC.steps[2].label}</figcaption>
            <WorkOrder
              business={EC.order.business}
              no={EC.order.no}
              lines={EC.order.lines}
              stamp={EC.order.stamp}
              className="ec-order"
            />
          </figure>

          <figure data-beat className="ec-beat">
            <figcaption className="ec-cap">4 · {EC.steps[3].label}</figcaption>
            <div className="ec-card ec-text">
              <p className="ec-small">
                <span>{EC.text.from}</span>
                <span>{EC.steps[3].at}</span>
              </p>
              <p className="ec-body">{EC.text.body}</p>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { WorkOrder } from "@/components/WorkOrder";
import { afterLoad, nextTask } from "@/lib/afterLoad";
import { scrollLibs } from "@/lib/scrollLibs";
import { useEffect, useRef } from "react";
import { SHIFT, type ShiftScene } from "@/content/home";
import { srcSetBase, withBase } from "@/lib/withBase";

/**
 * The night shift: the home page's one signature piece.
 *
 * One pinned stage. Scrolling runs a clock from closing time to opening
 * time; at each stop a different service does its job in a small, real UI
 * card. Rules carried over from Ember & Oak:
 * - one stage, never a blank frame: the outgoing scene finishes fading
 *   before the next one starts, so two headlines never overlap, and the
 *   stage itself never empties.
 * - the clock, the rail and a low amber "dawn" are driven straight from
 *   scroll progress (no React state per frame).
 * - reduced motion: no pin; CSS lays the scenes out as a plain list.
 * - screen readers get an ordered list of the same moments; the animated
 *   stage is hidden from them.
 */

const fmt = (min: number) => {
  const m = Math.round(min) % (24 * 60);
  const h24 = Math.floor(m / 60);
  const mm = String(m % 60).padStart(2, "0");
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  return { hm: `${h}:${mm}`, ap: h24 < 12 ? "AM" : "PM" };
};

/** Clock knots: [timeline position, minutes]. See the onUpdate comment. */
const KNOTS: [number, number][] = SHIFT.flatMap((sc, i): [number, number][] =>
  sc.card.kind === "stub"
    ? [[i + 0.12, sc.at], [i + 0.88, sc.at]]
    : [[i + 0.5, sc.at]],
);

function Card({ scene }: { scene: ShiftScene }) {
  const c = scene.card;
  switch (c.kind) {
    case "stub":
      return (
        <WorkOrder business={c.business} no={c.no} lines={c.lines} stamp={c.stamp} className="wo-live" />
      );
    case "call":
      return (
        <div className="shift-card">
          <p className="shift-card-head">
            <span className="shift-live" aria-hidden="true" />
            {c.caller}
          </p>
          <p className="shift-quote">{c.says}</p>
          <p data-step className="shift-outcome">
            {c.outcome}
          </p>
        </div>
      );
    case "auction":
      return (
        <div className="shift-card">
          <p className="shift-card-head">Google search</p>
          <p className="shift-search">
            <span aria-hidden="true">⌕</span> {c.query}
          </p>
          <div className="shift-ad">
            <span className="shift-ad-tag">Ad</span>
            <span>Your business · Open now · Call</span>
          </div>
          <p data-step className="shift-outcome">
            {c.bid}. {c.outcome}
          </p>
        </div>
      );
    case "followup":
      return (
        <div className="shift-card">
          <p className="shift-card-head">{c.lead}</p>
          <p className="shift-muted">{c.waiting}</p>
          <p data-step className="shift-bubble">
            {c.text}
          </p>
        </div>
      );
    case "inbox":
      return (
        <div className="shift-card">
          <p className="shift-card-head">
            Inbox <span className="shift-count">{c.count}</span>
          </p>
          <ol data-step className="shift-list">
            {c.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
            <li className="shift-more">+ 3 more that need you · {c.count - 6} filed</li>
          </ol>
        </div>
      );
    case "site":
      return (
        <div className="shift-card">
          <p className="shift-url">{c.url}</p>
          <div className="shift-site" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <p data-step className="shift-outcome">
            {c.outcome}
          </p>
        </div>
      );
  }
}

/**
 * The empty office, full-bleed behind the stage. Vera is never shown; the
 * lamp, the phone and the window light carry her. The photo sits in a frame
 * locked to its own aspect ratio and sized to cover the stage, so the light
 * overlays stay on the right objects at any viewport. Scroll drives them through CSS variables
 * and `data-kind` on the section.
 */
function Office() {
  return (
    <div className="office">
      <div className="office-frame" data-frame>
        {/* eslint-disable-next-line @next/next/no-img-element -- art-directed
            layer inside a fixed-ratio frame; next/image's wrapper fights it. */}
        <img
          className="office-img"
          src={withBase("/office/shift-night-1280.webp")}
          srcSet={srcSetBase("/office/shift-night-800.webp 800w, /office/shift-night-1280.webp 1280w")}
          sizes="(max-width: 767px) 200vw, 100vw"
          width={1280}
          height={720}
          alt=""
          loading="lazy"
          decoding="async"
        />
        {/* Night and dawn grades are baked into the files (public/office/
            shift-*.webp), cross-faded by scroll. No CSS filter anywhere: a
            filter repainted the photo every frame, and on a cold Chrome its
            first draw cost a ~200 ms GPU shader compile mid-scroll. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="office-img office-img-dawn"
          src={withBase("/office/shift-dawn-1280.webp")}
          srcSet={srcSetBase("/office/shift-dawn-800.webp 800w, /office/shift-dawn-1280.webp 1280w")}
          sizes="(max-width: 767px) 200vw, 100vw"
          width={1280}
          height={720}
          alt=""
          loading="lazy"
          decoding="async"
          data-dawn-img
        />
        <i className="office-sky" data-sky />
        <i className="office-lamp" data-lamp />
        <i className="office-face" />
        <i className="office-phone" />
      </div>
      <i className="office-shade" />
    </div>
  );
}

export function NightShift() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let revert: (() => void) | undefined;
    let cancelled = false;
    // GSAP loads after first paint (keeps it out of the LCP path).
    const ready = scrollLibs();
    const cancelIdle = afterLoad(() => {
      ready.then(
        async ([{ default: gsap }, { ScrollTrigger }]) => {
          // Setup runs in three short tasks (modules, timeline, pin) instead
          // of one long one, so a reader already scrolling never waits on it.
          await nextTask();
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);

          const scenes = gsap.utils.toArray<HTMLElement>("[data-scene]", el);
          const hm = el.querySelector<HTMLElement>("[data-clock-hm]");
          const ap = el.querySelector<HTMLElement>("[data-clock-ap]");
          const ticks = gsap.utils.toArray<HTMLElement>("[data-tick]", el);
          const n = scenes.length;
          let lastLabel = "";
          let lastActive = -1;
          let tl: gsap.core.Timeline | undefined;
          // Scroll writes go to these few layers only, never to the section:
          // a custom property on the section restyled its whole subtree on
          // every frame of the pin. Opacity and transform stay on the
          // compositor.
          const q = (s: string) => el.querySelector<HTMLElement>(s);
          const frame = q("[data-frame]");
          const dawnImg = q("[data-dawn-img]");
          const sky = q("[data-sky]");
          const lamp = q("[data-lamp]");
          const shiftDawn = q("[data-shift-dawn]");
          // Decode the office photos now, while nobody is scrolling, so the
          // pin's first frames never wait on an image decode.
          el.querySelectorAll("img").forEach((img) => {
            img.loading = "eager";
            img.decode?.().catch(() => undefined);
          });

          const ctx = gsap.context(() => {
            el.classList.add("is-live");
            gsap.set(scenes, { autoAlpha: 0, y: 24 });
            gsap.set(scenes[0], { autoAlpha: 1, y: 0 });
            gsap.set(el.querySelectorAll("[data-step]"), {
              autoAlpha: 0,
              y: 8,
            });

            // Timeline units: scene i owns [i, i + 1).
            const t = gsap.timeline({ defaults: { ease: "power2.out" } });
            tl = t;
            scenes.forEach((s, i) => {
              if (i > 0) {
                t.to(
                  scenes[i - 1],
                  { autoAlpha: 0, y: -24, duration: 0.18, ease: "power2.in" },
                  i - 0.2,
                );
                t.to(s, { autoAlpha: 1, y: 0, duration: 0.22 }, i - 0.04);
              }
              t.to(
                s.querySelectorAll("[data-step]"),
                { autoAlpha: 1, y: 0, duration: 0.2 },
                i + 0.3,
              );
              // The work order types itself out, tears, and gets stamped.
              const lines = s.querySelectorAll("[data-line]");
              if (lines.length) {
                gsap.set(lines, { clipPath: "inset(0 100% 0 0)" });
                gsap.set(s.querySelector("[data-stamp]"), { autoAlpha: 0, scale: 1.8 });
                lines.forEach((ln, k) =>
                  t.to(ln, { clipPath: "inset(0 0% 0 0)", duration: 0.1, ease: "steps(22)" }, i + 0.08 + k * 0.11),
                );
                const end = i + 0.08 + lines.length * 0.11;
                t.to(s.querySelector("[data-wo-top]"), { rotate: -2.5, y: -10, x: -4, duration: 0.08, ease: "power3.out" }, end + 0.02);
                t.to(s.querySelector("[data-stamp]"), { autoAlpha: 1, scale: 1, duration: 0.06, ease: "back.out(2)" }, end + 0.08);
              }
            });
            // Hold the last scene, then let it settle.
            t.to({}, { duration: 0.6 }, n - 0.6);
          }, el);
          revert = () => ctx.revert();

          await nextTask();
          if (cancelled) return;
          ctx.add(() => {
            ScrollTrigger.create({
              trigger: el,
              start: "top top",
              end: () => `+=${n * 55}%`,
              pin: true,
              scrub: 0.3,
              animation: tl,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                // Clock: one continuous curve through knots at each scene's
                // midpoint. The work-order scene gets two knots at the same
                // time, so the clock rests on 2:47 while the stub plays and
                // moves on smoothly after.
                const t = self.progress * n;
                let min = KNOTS[0][1];
                for (let k = 0; k < KNOTS.length - 1; k++) {
                  const [t0, m0] = KNOTS[k];
                  const [t1, m1] = KNOTS[k + 1];
                  if (t >= t1) { min = m1; continue; }
                  if (t > t0) min = m0 + (m1 - m0) * ((t - t0) / (t1 - t0));
                  break;
                }
                const { hm: h, ap: a } = fmt(min);
                const label = h + a;
                if (label !== lastLabel && hm && ap) {
                  hm.textContent = h;
                  ap.textContent = a;
                  lastLabel = label;
                }
                const p = self.progress;
                const dawn = Math.max(0, (p - 0.6) / 0.4);
                if (frame) frame.style.transform = `translate(var(--tx), -50%) scale(${(1 + p * 0.07).toFixed(4)})`;
                if (dawnImg) dawnImg.style.opacity = dawn.toFixed(3);
                if (sky) sky.style.opacity = (0.05 + dawn * 0.6).toFixed(3);
                if (lamp) lamp.style.opacity = (1 - dawn * 0.55).toFixed(3);
                if (shiftDawn) shiftDawn.style.opacity = dawn.toFixed(3);
                const active = Math.min(n - 1, Math.floor(p * n));
                if (active !== lastActive) {
                  lastActive = active;
                  const kind = SHIFT[active].card.kind;
                  if (el.dataset.kind !== kind) el.dataset.kind = kind;
                  ticks.forEach((tk, k) => tk.toggleAttribute("data-on", k <= active));
                }
              },
            });
          });
        },
      );
    });

    return () => {
      cancelled = true;
      cancelIdle();
      revert?.();
    };
  }, []);

  const first = fmt(SHIFT[0].at);

  return (
    <section
      ref={root}
      id="night-shift"
      data-kind={SHIFT[0].card.kind}
      aria-labelledby="shift-title"
      className="shift"
    >
      <h2 id="shift-title" className="sr-only">
        The night shift: what happens after you close
      </h2>
      <ol className="shift-sr">
        {SHIFT.map((s) => {
          const t = fmt(s.at);
          return (
            <li key={s.at}>
              {t.hm} {t.ap},{" "}
              <Link href={s.href} className="shift-sr-link">
                {s.label}
              </Link>
              : {s.line}
            </li>
          );
        })}
      </ol>

      <div className="shift-stage" aria-hidden="true">
        <Office />
        <div className="shift-dawn" data-shift-dawn />
        <div className="page shift-grid px-5 md:px-10">
          <div className="shift-clock">
            <p className="eyebrow">The night shift</p>
            <p className="shift-time">
              <span data-clock-hm>{first.hm}</span>
              <span data-clock-ap className="shift-ap">
                {first.ap}
              </span>
            </p>
          </div>

          <div className="shift-scenes">
            {SHIFT.map((s) => {
              const t = fmt(s.at);
              return (
                <article key={s.at} data-scene className="shift-scene">
                  <div className="shift-copy">
                    <p className="shift-static-time">
                      {t.hm} {t.ap}
                    </p>
                    <Link href={s.href} tabIndex={-1} className="shift-label">
                      {s.label} <span>→</span>
                    </Link>
                    <p className="shift-line">{s.line}</p>
                  </div>
                  <Card scene={s} />
                </article>
              );
            })}
          </div>

          <ol className="shift-rail">
            {SHIFT.map((s) => {
              const t = fmt(s.at);
              return (
                <li key={s.at} data-tick>
                  <span>
                    {t.hm} {t.ap}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

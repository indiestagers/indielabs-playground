"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LANDING } from "@/content/homePage";

const WORDS = LANDING.words;
/** How long each word holds before the next one forms. */
const CYCLE_MS = 4200;

type P = { x: number; y: number; vx: number; vy: number; tx: number | null; ty: number };
type Box = { x: number; y: number; w: number; h: number };

/**
 * The landing stage: a full-screen field of particles that gathers into one
 * word per service (VERA, TEXT, SITE, ADS, 7AM) and cycles. The cursor pushes
 * the particles; tapping the word, its caption or its tab opens that service.
 *
 * Plain 2D canvas, no library. Particle count scales with the screen and is
 * capped low on phones. The loop stops when the hero is off screen or the tab
 * is hidden. Reduced motion: the word is drawn once, still, and never cycles.
 */
export function ParticleHero() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  /** Set by the engine: show word i now (from a tab hover or focus). */
  const selectRef = useRef<(i: number) => void>(() => {});
  /** True while a tab or the caption is hovered or focused: no auto-cycle. */
  const holdRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    const cv = canvasRef.current;
    const stage = stageRef.current;
    if (!section || !cv || !stage) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fam =
      getComputedStyle(document.documentElement).getPropertyValue("--font-archivo").trim() ||
      "system-ui, sans-serif";
    let W = 0;
    let H = 0;
    const P: P[] = [];
    let cur = 0;
    let word: Box = { x: 0, y: 0, w: 0, h: 0 };
    let raf = 0;
    let visible = true;
    let px: number | null = null;
    let py = 0;
    let downAt: { x: number; y: number } | null = null;

    const inWord = (x: number, y: number) =>
      word.w > 0 && x >= word.x && x <= word.x + word.w && y >= word.y && y <= word.y + word.h;

    /** Sample the word's pixels inside the stage box, thinned to fit the particle count. */
    function targets(text: string, max: number) {
      const sr = stage!.getBoundingClientRect();
      const hr = section!.getBoundingClientRect();
      const ox = sr.left - hr.left;
      const oy = sr.top - hr.top;
      const sw = Math.max(1, Math.floor(sr.width));
      const sh = Math.max(1, Math.floor(sr.height));
      const oc = document.createElement("canvas");
      oc.width = sw;
      oc.height = sh;
      const c = oc.getContext("2d", { willReadFrequently: true });
      if (!c) return [];
      let fs = sh * 0.82;
      c.font = `800 ${fs}px ${fam}`;
      const w = c.measureText(text).width;
      if (w > sw * 0.94) {
        fs *= (sw * 0.94) / w;
        c.font = `800 ${fs}px ${fam}`;
      }
      c.fillStyle = "#fff";
      c.textAlign = "center";
      c.textBaseline = "middle";
      // Phones: the word sits low in its box, close to the caption and headline.
      const cy = sw < 768 ? sh * 0.64 : sh / 2;
      c.fillText(text, sw / 2, cy);
      const m = c.measureText(text);
      word = {
        x: ox + sw / 2 - m.actualBoundingBoxLeft,
        y: oy + cy - m.actualBoundingBoxAscent,
        w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight,
        h: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent,
      };
      // The caption sits just under the word, wherever the word lands.
      section!.style.setProperty("--cap-y", `${Math.round(word.y + word.h + 18)}px`);
      const d = c.getImageData(0, 0, sw, sh).data;
      let area = 0;
      for (let i = 3; i < d.length; i += 16) if (d[i] > 128) area += 4;
      const gap = Math.max(3, Math.ceil(Math.sqrt(area / (max * 0.85))));
      const pts: [number, number][] = [];
      for (let y = 0; y < sh; y += gap)
        for (let x = 0; x < sw; x += gap) if (d[(y * sw + x) * 4 + 3] > 128) pts.push([ox + x, oy + y]);
      for (let i = pts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pts[i], pts[j]] = [pts[j], pts[i]];
      }
      return pts;
    }

    function form(i: number, burst: boolean) {
      if (!W) return;
      cur = i;
      const pts = targets(WORDS[i].word, P.length);
      P.forEach((p, k) => {
        if (k < pts.length) {
          p.tx = pts[k][0];
          p.ty = pts[k][1];
        } else p.tx = null;
        if (burst) {
          p.vx += (Math.random() - 0.5) * 9;
          p.vy += (Math.random() - 0.5) * 9;
        }
      });
    }

    function draw() {
      ctx!.clearRect(0, 0, W, H);
      ctx!.fillStyle = "#34343d";
      for (const p of P) if (p.tx == null) ctx!.fillRect(p.x, p.y, 1.6, 1.6);
      ctx!.fillStyle = "#ffb020";
      for (const p of P) if (p.tx != null) ctx!.fillRect(p.x - 1.2, p.y - 1.2, 2.5, 2.5);
    }

    function snap() {
      for (const p of P) {
        if (p.tx != null) {
          p.x = p.tx;
          p.y = p.ty;
        }
        p.vx = p.vy = 0;
      }
      draw();
    }

    function step(t: number) {
      for (const p of P) {
        if (p.tx != null) {
          p.vx = (p.vx + (p.tx - p.x) * 0.05) * 0.84;
          p.vy = (p.vy + (p.ty - p.y) * 0.05) * 0.84;
        } else {
          p.vx = (p.vx + Math.sin(p.y * 0.012 + t) * 0.035) * 0.97;
          p.vy = (p.vy + Math.cos(p.x * 0.012 + t * 0.8) * 0.035) * 0.97;
        }
        if (px != null) {
          const dx = p.x - px;
          const dy = p.y - py;
          const dd = Math.hypot(dx, dy);
          if (dd < 100 && dd > 0.1) {
            const f = ((100 - dd) / 100) * 3.2;
            p.vx += (dx / dd) * f;
            p.vy += (dy / dd) * f;
          }
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.tx == null) {
          if (p.x < 0) p.x += W;
          else if (p.x > W) p.x -= W;
          if (p.y < 0) p.y += H;
          else if (p.y > H) p.y -= H;
        }
      }
      draw();
    }

    function layout() {
      W = Math.floor(section!.clientWidth);
      H = Math.floor(section!.clientHeight);
      if (!W || !H) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv!.width = Math.round(W * dpr);
      cv!.height = Math.round(H * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Phones: fewer, so the loop stays well inside a frame on a mid phone.
      const N = Math.round(W < 768 ? Math.min(750, (W * H) / 300) : Math.min(1700, (W * H) / 210));
      while (P.length < N)
        P.push({ x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, tx: null, ty: 0 });
      P.length = N;
      form(cur, false);
      if (!raf) snap();
    }

    const start = () => {
      if (raf || rm.matches || !visible || document.hidden) return;
      const tick = (now: number) => {
        step(now / 1000);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    selectRef.current = (i: number) => {
      if (i === cur) return;
      form(i, !rm.matches);
      if (!raf) snap();
      setIdx(i);
    };

    const local = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onMove = (e: PointerEvent) => {
      const { x, y } = local(e);
      if (e.pointerType === "mouse") {
        px = x;
        py = y;
        section.style.cursor = inWord(x, y) ? "pointer" : "";
      }
    };
    const onLeave = () => {
      px = null;
      section.style.cursor = "";
    };
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a, button")) return;
      downAt = local(e);
      if (e.pointerType !== "mouse") {
        // A tap pushes the particles once, from where the finger lands.
        px = downAt.x;
        py = downAt.y;
        window.setTimeout(() => {
          px = null;
        }, 180);
      }
    };
    const onUp = (e: PointerEvent) => {
      if (!downAt || (e.target as HTMLElement).closest("a, button")) return;
      const { x, y } = local(e);
      const still = Math.hypot(x - downAt.x, y - downAt.y) < 10;
      downAt = null;
      if (still && inWord(x, y)) router.push(WORDS[cur].href);
    };
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    section.addEventListener("pointerdown", onDown);
    section.addEventListener("pointerup", onUp);
    section.addEventListener("pointercancel", onLeave);

    const onRm = () => {
      if (rm.matches) {
        stop();
        snap();
      } else start();
    };
    rm.addEventListener("change", onRm);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    const ro = new ResizeObserver(() => layout());
    ro.observe(section);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(section);

    const timer = window.setInterval(() => {
      if (!raf || holdRef.current) return;
      const n = (cur + 1) % WORDS.length;
      form(n, true);
      setIdx(n);
    }, CYCLE_MS);

    layout();
    // The display font may land after first layout; re-form with the real glyphs.
    document.fonts
      ?.load(`800 120px ${fam}`)
      .catch(() => {})
      .then(() => {
        form(cur, false);
        if (!raf) snap();
      });
    start();

    return () => {
      stop();
      window.clearInterval(timer);
      ro.disconnect();
      io.disconnect();
      rm.removeEventListener("change", onRm);
      document.removeEventListener("visibilitychange", onVis);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      section.removeEventListener("pointerdown", onDown);
      section.removeEventListener("pointerup", onUp);
      section.removeEventListener("pointercancel", onLeave);
    };
  }, [router]);

  const hold = {
    onPointerEnter: () => (holdRef.current = true),
    onPointerLeave: () => (holdRef.current = false),
    onFocus: () => (holdRef.current = true),
    onBlur: () => (holdRef.current = false),
  };
  const w = WORDS[idx];

  return (
    <section ref={sectionRef} className="lp-hero" aria-labelledby="lp-title" data-fab-avoid="">
      <canvas ref={canvasRef} className="lp-canvas" aria-hidden="true" />
      <Link href={w.href} className="lp-cap" {...hold}>
        <span className="lp-cap-n" aria-hidden="true">
          0{idx + 1} / 0{WORDS.length}
        </span>
        <span className="lp-cap-t">
          {w.name}. <span className="text-ink-300">{w.line}</span> <span aria-hidden="true">→</span>
        </span>
      </Link>
      <div className="lp-inner page px-5 md:px-10">
        <div ref={stageRef} className="lp-stage" />
        <div className="lp-cap-slot" aria-hidden="true" />
        <div className="lp-foot">
          <div>
            <h1 id="lp-title" className="h-display lp-title">
              {LANDING.title}
              <span className="hp-soft block">{LANDING.accent}</span>
            </h1>
            <Link href="/contact" className="pill pill-book mt-6">
              Book a 15-minute call
            </Link>
          </div>
          <nav aria-label="Services">
            <ul className="lp-tabs" {...hold}>
              {WORDS.map((s, i) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="lp-tab"
                    data-on={i === idx ? "" : undefined}
                    onPointerEnter={() => selectRef.current(i)}
                    onFocus={() => selectRef.current(i)}
                  >
                    {s.tab}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LANDING } from "@/content/homePage";

const WORDS = LANDING.words;
/** How long each word holds before the next one forms. */
const CYCLE_MS = 4200;

/** `s`: dot size; the small phrase uses smaller, denser dots so it stays legible. */
type P = { x: number; y: number; vx: number; vy: number; tx: number | null; ty: number; s: number };
type Box = { x: number; y: number; w: number; h: number };

/**
 * The landing stage: a full-screen field of particles that gathers into a
 * big word plus a smaller phrase at its lower right, one pair per service
 * ("24X7 / Customer service", ...), and cycles. The cursor pushes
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

    /** Opaque pixels of one canvas, sampled every `gap` px, offset into the section. */
    function sample(c: CanvasRenderingContext2D, sw: number, sh: number, gap: number, ox: number, oy: number) {
      const d = c.getImageData(0, 0, sw, sh).data;
      const pts: [number, number][] = [];
      for (let y = 0; y < sh; y += gap)
        for (let x = 0; x < sw; x += gap) if (d[(Math.floor(y) * sw + Math.floor(x)) * 4 + 3] > 128) pts.push([ox + x, oy + y]);
      for (let i = pts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pts[i], pts[j]] = [pts[j], pts[i]];
      }
      return pts;
    }

    /**
     * Lay out the big word and its phrase in the stage box, then sample each.
     * The phrase is sampled first, densely, at a size that stays readable on
     * a phone; the big word gets the particles that are left.
     */
    function targets(text: string, sub: string, max: number) {
      const sr = stage!.getBoundingClientRect();
      const hr = section!.getBoundingClientRect();
      const ox = sr.left - hr.left;
      const oy = sr.top - hr.top;
      const sw = Math.max(1, Math.floor(sr.width));
      const sh = Math.max(1, Math.floor(sr.height));
      const phone = sw < 768;
      const mk = () => {
        const oc = document.createElement("canvas");
        oc.width = sw;
        oc.height = sh;
        return oc.getContext("2d", { willReadFrequently: true });
      };
      const cb = mk();
      const cs = mk();
      if (!cb || !cs) return [];
      const big = (fs: number) => `800 ${fs}px ${fam}`;
      const small = (fs: number) => `700 ${fs}px ${fam}`;

      // Big word: as large as the box allows, leaving room for the phrase.
      let fs = sh * 0.6;
      cb.font = big(fs);
      const bw = cb.measureText(text).width;
      if (bw > sw * 0.92) fs *= (sw * 0.92) / bw;
      // Phrase: about a quarter of the word, never below a legible floor.
      const minSub = phone ? 25 : 28;
      let ss = Math.max(minSub, fs * 0.24);
      // A little tracking keeps the dotted letters (e vs a) and words apart.
      const track = () => {
        cs.letterSpacing = `${(ss * 0.05).toFixed(1)}px`;
        cs.wordSpacing = `${(ss * 0.12).toFixed(1)}px`;
      };
      cs.font = small(ss);
      track();
      if (cs.measureText(sub).width > sw * 0.92) {
        ss *= (sw * 0.92) / cs.measureText(sub).width;
        cs.font = small(ss);
        track();
      }
      cb.font = big(fs);
      const mb = cb.measureText(text);
      const ms = cs.measureText(sub);
      const bL = mb.actualBoundingBoxLeft;
      const bWid = bL + mb.actualBoundingBoxRight;
      const bAsc = mb.actualBoundingBoxAscent;
      const bH = bAsc + mb.actualBoundingBoxDescent;
      const sWid = ms.actualBoundingBoxLeft + ms.actualBoundingBoxRight;
      const sAsc = ms.actualBoundingBoxAscent;
      const sH = sAsc + ms.actualBoundingBoxDescent;
      const lead = Math.max(8, fs * 0.1);

      // Phrase hangs under the word's right edge; if it is the wider of the
      // two, the word slides right so the pair still ends flush.
      const pairW = Math.max(bWid, sWid);
      const pairH = bH + lead + sH;
      const left = (sw - pairW) / 2;
      const right = left + pairW;
      // Phones: the pair sits low in its box, close to the caption and headline.
      const top = Math.max(0, (phone ? sh * 0.62 : sh / 2) - pairH / 2);
      const bx = right - bWid + bL;
      const by = top + bAsc;
      const sx = right - ms.actualBoundingBoxRight;
      const sy = top + bH + lead + sAsc;

      for (const [c, f, t, x, y] of [
        [cb, big(fs), text, bx, by],
        [cs, small(ss), sub, sx, sy],
      ] as const) {
        c.font = f;
        c.fillStyle = "#fff";
        c.textAlign = "left";
        c.textBaseline = "alphabetic";
        c.fillText(t, x, y);
      }

      word = { x: ox + left, y: oy + top, w: pairW, h: pairH };
      // The caption sits just under the pair, wherever it lands.
      section!.style.setProperty("--cap-y", `${Math.round(word.y + word.h + 18)}px`);

      // Phrase: a fixed, fine pitch so its letters read; looser if it would
      // take more than half the particles.
      let sg = phone ? 1.6 : Math.max(2, Math.round(ss / 13));
      let sp = sample(cs, sw, sh, sg, ox, oy);
      while (sp.length > max * 0.5) {
        sg += 0.25;
        sp = sample(cs, sw, sh, sg, ox, oy);
      }
      const rest = max - sp.length;
      const d = cb.getImageData(0, 0, sw, sh).data;
      let area = 0;
      for (let i = 3; i < d.length; i += 16) if (d[i] > 128) area += 4;
      const bg = Math.max(3, Math.ceil(Math.sqrt(area / (rest * 0.85))));
      const bp = sample(cb, sw, sh, bg, ox, oy);
      const dot = Math.min(2.5, Math.max(1.2, sg * 0.8));
      return [...bp.map(([x, y]) => [x, y, 2.5] as const), ...sp.map(([x, y]) => [x, y, dot] as const)];
    }

    function form(i: number, burst: boolean) {
      if (!W) return;
      cur = i;
      const pts = targets(WORDS[i].word, WORDS[i].sub, P.length);
      P.forEach((p, k) => {
        if (k < pts.length) {
          p.tx = pts[k][0];
          p.ty = pts[k][1];
          p.s = pts[k][2];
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
      for (const p of P) if (p.tx != null) ctx!.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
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
      const N = Math.round(W < 768 ? Math.min(950, (W * H) / 300) : Math.min(2600, (W * H) / 150));
      while (P.length < N)
        P.push({ x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, tx: null, ty: 0, s: 2.5 });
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

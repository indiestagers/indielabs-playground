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
 * ("24/7 / Customer service", ...), and cycles. The cursor pushes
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
     * One geometry for all five pairs (Chief, round 2c): every big word at the
     * same size (the size at which the widest, "Confidence", fits the screen),
     * every phrase at one size, and one particle pitch for all big words,
     * chosen so the densest pair still fits the particle budget. Long words
     * get wider, never smaller or sparser. Cached until the size changes.
     */
    type Geo = { key: string; fs: number; ss: number; bp: number; sp: number; bdot: number; sdot: number };
    let geo: Geo | null = null;
    const big = (fs: number) => `800 ${fs}px ${fam}`;
    const small = (fs: number) => `700 ${fs}px ${fam}`;
    const track = (c: CanvasRenderingContext2D, ss: number) => {
      // A little tracking keeps the dotted letters (e vs a) and words apart.
      c.letterSpacing = `${(ss * 0.05).toFixed(1)}px`;
      c.wordSpacing = `${(ss * 0.12).toFixed(1)}px`;
    };
    const canvas = (w: number, h: number) => {
      const oc = document.createElement("canvas");
      oc.width = w;
      oc.height = h;
      return oc.getContext("2d", { willReadFrequently: true });
    };

    /** Draw one pair into two canvases (big, small); returns its bounding box. */
    function drawPair(cb: CanvasRenderingContext2D, cs: CanvasRenderingContext2D, text: string, sub: string, g: Geo, bw: number, bh: number, phone: boolean) {
      cb.font = big(g.fs);
      cs.font = small(g.ss);
      track(cs, g.ss);
      const mb = cb.measureText(text);
      const ms = cs.measureText(sub);
      const bL = mb.actualBoundingBoxLeft;
      const bWid = bL + mb.actualBoundingBoxRight;
      // Cap height from a fixed glyph, so every word sits on the same line
      // whatever its letters (24/7 has no descender, Facing does).
      const cap = cb.measureText("H").actualBoundingBoxAscent;
      const sCap = cs.measureText("H").actualBoundingBoxAscent;
      const sWid = ms.actualBoundingBoxLeft + ms.actualBoundingBoxRight;
      const lead = Math.max(8, g.fs * 0.12);
      const pairW = Math.max(bWid, sWid);
      const pairH = cap + lead + sCap + g.ss * 0.25;
      const left = (bw - pairW) / 2;
      const right = left + pairW;
      // Phones: the pair sits low in its box, close to the caption and headline.
      const top = Math.max(0, (phone ? bh * 0.6 : bh * 0.5) - pairH / 2);
      for (const [c, t, x, y] of [
        [cb, text, right - bWid + bL, top + cap],
        [cs, sub, right - ms.actualBoundingBoxRight, top + cap + lead + sCap],
      ] as const) {
        c.fillStyle = "#fff";
        c.textAlign = "left";
        c.textBaseline = "alphabetic";
        c.fillText(t, x, y);
      }
      return { left, top, w: pairW, h: pairH };
    }

    function opaque(c: CanvasRenderingContext2D, w: number, h: number) {
      const d = c.getImageData(0, 0, w, h).data;
      let n = 0;
      for (let i = 3; i < d.length; i += 16) if (d[i] > 128) n += 4;
      return n;
    }

    function measure(bw: number, bh: number, max: number): Geo {
      const key = `${bw}x${bh}x${max}`;
      if (geo?.key === key) return geo;
      const phone = bw < 768;
      const c = canvas(bw, bh)!;
      // Big words: the widest decides the size for all five.
      c.font = big(100);
      const widest = Math.max(...WORDS.map((w) => c.measureText(w.word).width));
      let fs = (100 * bw * (phone ? 0.92 : 0.9)) / widest;
      fs = Math.min(fs, bh * 0.62);
      // Phrases: one size, legible on a phone, the widest one fits.
      let ss = Math.max(phone ? 25 : 28, fs * 0.22);
      c.font = small(ss);
      track(c, ss);
      const sw = Math.max(...WORDS.map((w) => c.measureText(w.sub).width));
      if (sw > bw * 0.92) ss *= (bw * 0.92) / sw;
      const sp = phone ? 1.6 : Math.max(2, Math.round(ss / 13));
      const g: Geo = { key, fs, ss, bp: 3, sp, bdot: 2.5, sdot: Math.min(2.5, Math.max(1.2, sp * 0.8)) };
      // Pitch: fit the densest pair (big word at bp, phrase at sp) in budget.
      let need = 0;
      for (const w of WORDS) {
        const cb = canvas(bw, bh)!;
        const cs = canvas(bw, bh)!;
        drawPair(cb, cs, w.word, w.sub, g, bw, bh, phone);
        const bigA = opaque(cb, bw, bh);
        const subN = opaque(cs, bw, bh) / (sp * sp);
        need = Math.max(need, bigA / Math.max(1, max * 0.97 - subN));
      }
      g.bp = Math.max(phone ? 2.6 : 3, Math.sqrt(need));
      g.bdot = Math.min(2.8, Math.max(1.6, g.bp * 0.62));
      geo = g;
      return g;
    }

    /** Lay out pair i over the full width of the section, then sample it. */
    function targets(text: string, sub: string, max: number) {
      const sr = stage!.getBoundingClientRect();
      const hr = section!.getBoundingClientRect();
      const oy = sr.top - hr.top;
      const bw = Math.max(1, Math.floor(hr.width));
      const bh = Math.max(1, Math.floor(sr.height));
      const phone = bw < 768;
      const g = measure(bw, bh, max);
      const cb = canvas(bw, bh);
      const cs = canvas(bw, bh);
      if (!cb || !cs) return [];
      const box = drawPair(cb, cs, text, sub, g, bw, bh, phone);
      word = { x: box.left, y: oy + box.top, w: box.w, h: box.h };
      // The caption sits just under the pair, wherever it lands.
      section!.style.setProperty("--cap-y", `${Math.round(word.y + word.h + 18)}px`);
      const sp = sample(cs, bw, bh, g.sp, 0, oy);
      const bp = sample(cb, bw, bh, g.bp, 0, oy).slice(0, Math.max(0, max - sp.length));
      return [...bp.map(([x, y]) => [x, y, g.bdot] as const), ...sp.map(([x, y]) => [x, y, g.sdot] as const)];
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
      const N = Math.round(W < 768 ? Math.min(1400, (W * H) / 220) : Math.min(4200, (W * H) / 110));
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
        geo = null;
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

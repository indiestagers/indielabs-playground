"use client";

import { afterIdle } from "@/lib/afterIdle";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { AVATAR } from "@/lib/avatar";
import { BEATS, FALLBACK_CUT_AT_MS, WORD_STAGGER } from "@/lib/heroScript";
import { PORTRAIT_QUERY } from "@/lib/veraMedia";

/**
 * Hero: the receptionist finishes a call, hangs up, and turns to camera.
 *
 * TWO CLIPS, NOT ONE — this is a production constraint, not a preference.
 * Generating "handles call → hangs up → turns → delivers a lip-synced
 * monologue" as a single take asks an AI video model to do its two hardest
 * things at once (sustained identity across a large motion, and accurate
 * lip-sync). Splitting it is how this would be shot for real:
 *
 *   Clip A — the call, the hang-up, the turn. Pure motion, no lip-sync
 *            needed; the handset covers her jaw for most of it.
 *   Clip B — locked off, facing camera, delivering the line. Lip-synced.
 *
 * A plays once, then cross-fades into B, which loops. The cut lands on the
 * turn, which is also the moment the page earns attention.
 *
 * AUTOPLAY — Chrome, Safari and Firefox all refuse to autoplay audio until
 * the user interacts. No flag changes this. So both clips start MUTED and the
 * line is carried by on-screen kinetic type, which also gives us real text for
 * SEO and screen readers. Audio is opt-in via the speaker control or the first
 * click anywhere (browsers count that as the gesture, so it picks up
 * mid-sentence rather than restarting).
 *
 * NOTHING IS GATED. The CTAs land at 1.8s while the monologue runs to ~10s.
 * An intro that holds the page hostage is an interstitial, and it will cost
 * conversions no matter how good the render is.
 */

type Phase = "call" | "toCamera";

type Props = {
  /** Clip A — the call, hang-up, and turn. */
  callClipSrc?: string;
  /** Clip B — locked off, facing camera, lip-synced. Loops. */
  toCameraClipSrc?: string;
  /** Clip B loops instead of holding its last frame (a robot idle loop). */
  toCameraLoops?: boolean;
  /** Poster frame. Also the LCP image while clip A buffers. */
  posterSrc?: string;
  /** 9:16 clips and poster for portrait screens. */
  portrait?: { pickup: string; turn: string; poster: string };
  /** Horizontal crop origin (0–1) for landscape screens; portrait centres. */
  cropX?: number;
  /**
   * Whether the clips carry an audio track. The current renders are silent
   * (Veo Lite outputs no audio; the ElevenLabs VO gets muxed in later), and
   * a "Hear her" button over a silent video is a broken promise — so the
   * toggle and the first-gesture unmute only exist when there is sound.
   */
  hasAudio?: boolean;
};

export function ReceptionHero({
  callClipSrc,
  toCameraClipSrc,
  toCameraLoops = false,
  posterSrc,
  portrait,
  cropX = 0.52,
  hasAudio = true,
}: Props) {
  const reduceMotion = useReducedMotion();
  const callRef = useRef<HTMLVideoElement>(null);
  const cameraRef = useRef<HTMLVideoElement>(null);
  // Derived from props, not set from an effect: with no clip A there is no
  // call to play, so the hero should mount already on clip B rather than
  // render once and immediately cascade a re-render.
  const [phase, setPhase] = useState<Phase>(callClipSrc ? "call" : "toCamera");
  const [muted, setMuted] = useState(true);

  const hasVideo = Boolean(callClipSrc || toCameraClipSrc);
  /** The clip carrying audio at any moment — only one is ever audible. */
  const activeRef = phase === "call" ? callRef : cameraRef;

  // t0: the moment the performance starts. The beats are timed against the
  // clips (beats 2–3 match her spoken words), and the clips now attach after
  // first paint, so the beats wait for clip A to actually play. Without
  // video, under reduced motion, or if autoplay is refused, they start
  // shortly after mount instead.
  const [t0, setT0] = useState(!hasVideo || !callClipSrc);
  useEffect(() => {
    if (t0) return;
    const el = callRef.current;
    const go = () => setT0(true);
    const fallback = setTimeout(go, 3500);
    el?.addEventListener("playing", go, { once: true });
    return () => {
      clearTimeout(fallback);
      el?.removeEventListener("playing", go);
    };
  }, [t0]);

  // The poster stays until clip A has really drawn frames: a refused autoplay
  // or a slow network leaves the still up instead of a black hero.
  const [aLive, setALive] = useState(false);
  useEffect(() => {
    const el = callRef.current;
    if (!el) return;
    const on = () => setALive(true);
    el.addEventListener("playing", on, { once: true });
    return () => el.removeEventListener("playing", on);
  }, []);

  const cut = useCallback(() => {
    setPhase((p) => (p === "call" ? "toCamera" : p));
  }, []);

  // Cut on clip A ending, with a timer as backstop. A stalled or missing
  // `ended` event would otherwise strand the hero on the phone call forever.
  //
  // The backstop is timed from when playback actually STARTS, not from
  // mount. Timed from mount it raced the clip: any load delay meant the
  // timer fired before `ended` and cut the turn short (measured: clip A cut
  // at 5.79s of 6.04s). A hard ceiling from mount still covers a clip that
  // never starts at all.
  useEffect(() => {
    if (!hasVideo || !callClipSrc) return;
    const el = callRef.current;
    let backstop: ReturnType<typeof setTimeout> | undefined;
    const arm = () => {
      clearTimeout(backstop);
      backstop = setTimeout(cut, FALLBACK_CUT_AT_MS);
    };
    const ceiling = setTimeout(cut, FALLBACK_CUT_AT_MS + 6000);
    el?.addEventListener("playing", arm, { once: true });
    return () => {
      clearTimeout(backstop);
      clearTimeout(ceiling);
      el?.removeEventListener("playing", arm);
    };
  }, [hasVideo, callClipSrc, cut]);

  // First interaction anywhere unmutes whichever clip is currently playing.
  useEffect(() => {
    if (!hasVideo || !hasAudio) return;

    const onFirstGesture = () => {
      const el = activeRef.current;
      if (!el) return;
      el.muted = false;
      // play() can still reject if the gesture wasn't trusted. Only flip the
      // control when audio actually started, so the UI never lies.
      el.play().then(
        () => setMuted(false),
        () => {
          el.muted = true;
        },
      );
    };

    window.addEventListener("pointerdown", onFirstGesture, { once: true });
    window.addEventListener("keydown", onFirstGesture, { once: true });
    return () => {
      window.removeEventListener("pointerdown", onFirstGesture);
      window.removeEventListener("keydown", onFirstGesture);
    };
  }, [hasVideo, hasAudio, activeRef]);

  // Carry the mute choice across the cut, so turning sound on during the call
  // doesn't get silently undone the moment she turns to camera.
  useEffect(() => {
    const el = activeRef.current;
    if (!el) return;
    el.muted = muted;
    if (!muted) void el.play().catch(() => undefined);
  }, [phase, muted, activeRef]);

  const toggleMute = () => setMuted((m) => !m);

  return (
    /* Sticky, z-0: the hero holds the viewport while <main> (z-10) scrolls over
        it. This is what makes the scene continuous — the frame physically never
        moves, so it cannot duplicate at the section seam. */
    <section
      className="rh-hero sticky top-0 z-0 min-h-[100svh] w-full overflow-hidden bg-ink-950"
      style={{ ["--rh-x" as string]: `${Math.round(cropX * 100)}%` }}
    >
      {/* ---- Her ---------------------------------------------------- */}
      <div className="absolute inset-0">
        {hasVideo ? (
          <>
            {/* The LCP image: clip A's first frame, art-directed for
                portrait. Hidden the moment clip A is actually playing, so
                it never shows through the A-to-B crossfade. */}
            {posterSrc && (
              <picture>
                {portrait && <source media={PORTRAIT_QUERY} srcSet={portrait.poster} />}
                <img
                  src={posterSrc}
                  alt=""
                  aria-hidden="true"
                  fetchPriority="high"
                  decoding="async"
                  className="hero-clip absolute inset-0 h-full w-full object-cover"
                  style={{ opacity: aLive ? 0 : 0.92 }}
                />
              </picture>
            )}
            <ClipLayer
              ref={callRef}
              src={callClipSrc}
              srcPortrait={portrait?.pickup}
              visible={phase === "call"}
              loop={false}
              onEnded={cut}
            />
            <ClipLayer
              ref={cameraRef}
              src={toCameraClipSrc}
              srcPortrait={portrait?.turn}
              visible={phase === "toCamera"}
              // Holds its last frame instead of looping. A loop would restart
              // her line under the note's flight, and the note needs one
              // stable frame to lift off — that's the whole reason the
              // alignment is tractable. See NoteToCards.
              loop={toCameraLoops}
              freezeOnEnd={!toCameraLoops}
            />
          </>
        ) : posterSrc ? (
          // Still only, no clips yet. A very slow scale gives the frame a
          // breath of life without pretending to be video — a dead-still
          // hero reads as a broken player.
          <motion.img
            src={posterSrc}
            alt=""
            aria-hidden="true"
            className="hero-clip h-full w-full object-cover"
            initial={reduceMotion ? false : { scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 18, ease: "linear" }}
          />
        ) : (
          <DeskPlaceholder reduceMotion={Boolean(reduceMotion)} />
        )}
      </div>

      {/* Vignette — keeps the corners black whatever the render does. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,5,6,0.85)_100%)]"
      />

      {/* ---- Wordmark, occluded ------------------------------------- */}
      {/* Parked in the upper 42% so it never lands behind the copy block.
          Ghost type behind body text is the fastest way to look amateur. */}
      <div
        data-hero-copy
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[42%] flex -translate-y-1/2 justify-center"
      >
        <motion.span
          // Settles by scale only. Fading it in from 0 made this 7% ghost
          // word the page's LCP, ~1.6 s late on mobile.
          initial={reduceMotion ? false : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="occluded-word block select-none"
        >
          {/* SVG text, not a text node: a 7% ghost word must not be the
              page's LCP element (Lighthouse measured it at 3.8 s). */}
          <svg viewBox="0 0 1000 150" className="h-auto w-[min(92vw,78rem)] overflow-visible">
            <text
              x="500"
              y="122"
              textAnchor="middle"
              textLength="980"
              lengthAdjust="spacingAndGlyphs"
              fill="currentColor"
              className="text-ink-100/[0.07]"
              style={{ font: "800 150px var(--font-display)", letterSpacing: "-0.045em" }}
            >
              INDIELABS
            </text>
          </svg>
        </motion.span>
      </div>

      {/* Bottom scrim — guarantees the copy sits on darkness. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[70%] bg-gradient-to-t from-ink-950 via-ink-950/90 to-transparent md:h-[58%]"
      />

      {/* Nav: the shared SiteHeader (fixed, transparent at the top) sits over the hero. */}

      {/* ---- Her line, as kinetic type ------------------------------ */}
      <div data-hero-copy className="absolute inset-x-0 bottom-0 z-30 px-6 pb-16 md:px-10 md:pb-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="eyebrow mb-5"
            >
              {/* One line on phones (the full title wrapped over her chest).
                  The AI disclosure stays in both. */}
              <span className="md:hidden">{AVATAR.name} · AI assistant</span>
              <span className="hidden md:inline">{AVATAR.name} — {AVATAR.title}</span>
            </motion.p>

            <h1 className="flex flex-col gap-1.5">
              {BEATS.map((beat) => (
                <BeatLine
                  // Remount at t0 so the beats run from the clip's real start.
                  key={`${beat.text}-${t0 ? 1 : 0}`}
                  text={beat.text}
                  tone={beat.tone}
                  delay={t0 ? beat.at : 3600}
                  reduceMotion={Boolean(reduceMotion)}
                />
              ))}
            </h1>

            {/* Deliberately early — the monologue runs to ~10s and must never
                be a gate on acting. */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Link href="#studio" className="pill pill-solid">
                Talk to {AVATAR.name}
              </Link>
              <Link href="/#services" className="pill pill-ghost">
                Everything else we build
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.1, duration: 0.6 }}
            className="flex items-center gap-4 md:flex-col md:items-end"
          >
            {hasVideo && hasAudio ? (
              <button
                type="button"
                onClick={toggleMute}
                aria-pressed={!muted}
                className="pill pill-ghost"
              >
                <span aria-hidden="true">{muted ? "🔇" : "🔊"}</span>
                {muted ? "Hear her" : "Sound on"}
              </button>
            ) : null}

            <span className="eyebrow hidden md:block">Scroll</span>
            <motion.span
              aria-hidden="true"
              animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="block h-8 w-px bg-gradient-to-b from-ink-500 to-transparent"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function ClipLayer({
  ref,
  src,
  srcPortrait,
  visible,
  loop,
  freezeOnEnd,
  onEnded,
}: {
  ref: React.RefObject<HTMLVideoElement | null>;
  src?: string;
  /** Used instead of `src` on portrait screens (decided when the clip arms). */
  srcPortrait?: string;
  visible: boolean;
  loop: boolean;
  /** Pause on the final frame rather than resetting to black. */
  freezeOnEnd?: boolean;
  onEnded?: () => void;
}) {
  // A clip plays only while it is the visible one.
  //
  // Both clips used to carry `autoPlay`, which meant clip B ran invisibly from
  // mount and was ~6s deep — i.e. her line already finished — by the time the
  // cut revealed it. It happened to look right only because B's 6.02s loop
  // wrapped near A's 6.04s end; that is coincidence, and it drifts. Now B is
  // rewound to 0 and started at the cut, so the reveal always plays from its
  // first frame.
  // Poster first, clips after: the video files (~1.1 MB together) are only
  // attached once the page has loaded and gone idle, so they never compete
  // with first paint. Until then the poster shows, which is the clip's own
  // first frame.
  const [armed, setArmed] = useState<string | undefined>(undefined);
  useEffect(() => {
    let cancel = () => {};
    const arm = () => {
      cancel = afterIdle(() => {
        const portrait = srcPortrait && window.matchMedia(PORTRAIT_QUERY).matches;
        setArmed(portrait ? srcPortrait : src);
      }, 1200);
    };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return () => {
      window.removeEventListener("load", arm);
      cancel();
    };
  }, [src, srcPortrait]);
  const liveSrc = armed;

  useEffect(() => {
    const el = ref.current;
    if (!el || !liveSrc) return;

    if (!visible) {
      el.pause();
      return;
    }

    const start = () => {
      if (el.currentTime > 0.05) el.currentTime = 0;
      void el.play().catch(() => undefined);
    };
    start();

    // Browsers reject or suspend play() in a backgrounded tab. Without this
    // retry, a visitor who tabs away during the intro and comes back finds
    // the hero frozen on a still frame — and the frame it freezes on is the
    // reveal, the one moment the page cannot afford to lose.
    const onVisible = () => {
      if (document.visibilityState === "visible" && el.paused) start();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [visible, liveSrc, ref]);

  if (!src) return null;
  return (
    <video
      ref={ref}
      className="hero-clip absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out"
      style={{ opacity: visible ? 0.92 : 0 }}
      src={liveSrc}
      muted
      loop={loop}
      onEnded={freezeOnEnd ? undefined : onEnded}
      playsInline
      // `auto`, not `metadata`: the second clip must be buffered before the
      // cut, or the page's single most important moment opens on a stall.
      // Both files are under 1MB, so this is cheap.
      preload="auto"
      aria-hidden="true"
    />
  );
}

function BeatLine({
  text,
  tone,
  delay,
  reduceMotion,
}: {
  text: string;
  tone: "overheard" | "lead" | "muted" | "accent";
  delay: number;
  reduceMotion: boolean;
}) {
  const cls =
    tone === "accent"
      ? "accent-line text-signal-500 text-2xl md:text-4xl"
      : tone === "overheard"
        ? "font-sans text-ink-400 text-base md:text-xl italic"
        : tone === "muted"
          ? "font-sans text-ink-400 text-lg md:text-2xl"
          : "font-display font-semibold text-ink-100 text-xl md:text-3xl tracking-[-0.02em]";

  // Word-level stagger reads as speech. Character-level reads as a glitch
  // effect and fights the premise that a person is talking to you.
  const words = text.split(" ");

  return (
    <span className={`block ${cls}`}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={reduceMotion ? false : { opacity: 0, y: "0.4em" }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: delay + i * WORD_STAGGER,
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block whitespace-pre"
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Stand-in until the Higgsfield clips exist: a dark room with one warm lamp
 * pooling on an unseen desk, and a phone indicator that pulses like a line
 * ringing. Reads as "somewhere a phone is being answered" rather than
 * "asset missing". Delete once both clips are wired.
 */
function DeskPlaceholder({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {/* Lamp pool, high and slightly off-center — where her desk will be. */}
      <motion.div
        className="absolute left-1/2 top-[38%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 hidden rounded-full"
        animate={reduceMotion ? undefined : { opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* The line, ringing. */}
      <motion.span
        className="absolute left-1/2 top-[38%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink-100"
        animate={reduceMotion ? undefined : { opacity: [1, 0.25, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      />
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute left-1/2 top-[38%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink-100/20"
          animate={
            reduceMotion ? undefined : { scale: [1, 2.6], opacity: [0.5, 0] }
          }
          transition={{
            duration: 3.4,
            repeat: Infinity,
            ease: "easeOut",
            delay: i * 1.13,
          }}
        />
      ))}
    </div>
  );
}

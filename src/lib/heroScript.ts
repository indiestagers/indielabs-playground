/**
 * Vera's opening line, as timed beats.
 *
 * Single source of truth for the performance: the hero's kinetic type reads
 * it, and the voice pill waits on `SCRIPT_ENDS_AT` so it rises the moment she
 * stops talking rather than at an arbitrary scroll depth.
 *
 * TIMED AGAINST THE REAL RENDERS (2026-08-05):
 *   Clip A  0.00 – 6.04s   call, hang-up, turn. SILENT (generated `sound off`).
 *   Clip B  6.04 – 12.06s  to camera, push-in. Speech starts ~1.4s in, i.e.
 *                          ~7.4s absolute — measured from the audio RMS, which
 *                          sits at −62 dB until it jumps to −29 dB.
 *
 * Beats 0–1 land over clip A. Because that clip carries no audio there is no
 * lip-sync to contradict, so on-screen text there is free. Beats 2–3 are the
 * words she actually speaks and must match the VO exactly — type drifting
 * against a visible speaking mouth is the most noticeable error available.
 */

export type Beat = {
  at: number;
  text: string;
  tone: "overheard" | "lead" | "muted" | "accent";
};

export const BEATS: Beat[] = [
  // -- Clip A (silent). Overheard: you are not being addressed yet. --------
  {
    at: 0.6,
    text: "…Thursday at ten. You're all set, Mr. Alvarez.",
    tone: "overheard",
  },
  { at: 4.2, text: "That's the ninth booking tonight.", tone: "lead" },
  // -- Clip B (spoken). Must match the VO verbatim. ------------------------
  { at: 7.5, text: "This office closed at six.", tone: "muted" },
  {
    at: 9.3,
    text: "I'm an AI receptionist, and I tell every caller.",
    tone: "accent",
  },
];

/** Per-word stagger inside a beat. Shared so the end time stays honest. */
export const WORD_STAGGER = 0.055;

/** Seconds from mount until the last word of the last beat has landed. */
const last = BEATS[BEATS.length - 1];
export const SCRIPT_ENDS_AT =
  last.at + last.text.split(" ").length * WORD_STAGGER + 0.6;

/**
 * When clip A cuts to clip B, if the `ended` event never fires. Clip A (the
 * robot, 2026-12-11) is 5.0s; the backstop sits just past that so a stalled
 * event can't strand the hero on the phone call forever.
 */
export const FALLBACK_CUT_AT_MS = 5200;

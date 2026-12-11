/**
 * Every image and clip that shows Vera, in one place.
 *
 * Swapping her look (IL-05: the 3D character becomes a photoreal AI robot)
 * means editing this file only. The name "Vera" and the AI disclosure in the
 * copy stay as they are.
 *
 * Rules for whatever goes in here:
 * - Same night-office world: near-black room, one warm amber lamp, no second hue.
 * - `poster` is the LCP image. It must be the first frame of `pickup`, so the
 *   cut from still to video is invisible. Keep it a webp under ~120 KB.
 * - `sequence` frame 0 must equal the last frame of `turn` (NoteToCards lifts
 *   off it). Set it to null when there is no matching frame sequence, and the
 *   section fades straight to the cards over the live hero instead.
 */

export type FrameSequence = {
  /** Folder under /public holding f001.jpg … (16:9) */
  dir: string;
  /** Same frames cut 9:16 around her, for portrait screens. */
  portraitDir?: string;
  count: number;
};

/** Screens that get the 9:16 cut (phones, portrait tablets). */
export const PORTRAIT_QUERY = "(max-aspect-ratio: 4/5)";

export type VeraMedia = {
  /** Clip A: the call is answered. Plays once. */
  pickup: string;
  /** 9:16 versions for PORTRAIT_QUERY screens (optional). */
  portrait?: { pickup: string; turn: string; poster: string };
  /** Clip B: after the call. Holds its last frame, or loops if `turnLoops`. */
  turn: string;
  turnLoops: boolean;
  /** First frame of `pickup`; the LCP image while it buffers. */
  poster: string;
  /** The note-lift scrub on /ai-receptionist, or null to skip it. */
  sequence: FrameSequence | null;
  /** Horizontal crop origin shared by the hero video and the sequence canvas. */
  cropX: number;
  /** Receptionist row thumbnail in the home services list. */
  homeThumb: string;
};

// IL-05: the photoreal robot (crew-video, 2026-12-11). A -> B (loop) -> C is
// continuous. File names match the Video agent's delivery so a re-rendered A
// can be dropped over the same files.
export const VERA: VeraMedia = {
  pickup: "/vera/robot/robot-a-1280.mp4",
  turn: "/vera/robot/robot-b-1280.mp4",
  turnLoops: true,
  poster: "/vera/robot/robot-a-poster.jpg",
  portrait: {
    pickup: "/vera/robot/robot-a-720x1280.mp4",
    turn: "/vera/robot/robot-b-720x1280.mp4",
    poster: "/vera/robot/robot-a-poster-720x1280.jpg",
  },
  sequence: { dir: "/vera/robot/lift-1280", portraitDir: "/vera/robot/lift-720x1280", count: 120 },
  cropX: 0.42,
  homeThumb: "/office/night-800.webp",
};

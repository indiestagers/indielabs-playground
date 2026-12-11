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
  /** Folder under /public holding f001.jpg … */
  dir: string;
  count: number;
};

export type VeraMedia = {
  /** Clip A: the call is answered. Plays once. */
  pickup: string;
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

export const VERA: VeraMedia = {
  pickup: "/vera/call-3d.mp4",
  turn: "/vera/to-camera-3d.mp4",
  turnLoops: false,
  poster: "/vera/poster-3d.webp",
  sequence: { dir: "/vera/lift-v3", count: 121 },
  cropX: 0.52,
  homeThumb: "/office/night-800.webp",
};

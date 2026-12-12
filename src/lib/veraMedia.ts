import { withBase } from "@/lib/withBase";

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
 * - `turn` stays on screen under the call story (CallStory), dimmed, so it
 *   should loop cleanly.
 */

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
  /** Horizontal crop origin of the 16:9 hero clips (portrait cuts are centred). */
  cropX: number;
  /** Receptionist row thumbnail in the home services list. */
  homeThumb: string;
};

// IL-05: the photoreal robot (crew-video, 2026-12-11). A -> B (loop) -> C is
// continuous. File names match the Video agent's delivery so a re-rendered A
// can be dropped over the same files.
export const VERA: VeraMedia = {
  pickup: withBase("/vera/robot/robot-a-1280.mp4"),
  turn: withBase("/vera/robot/robot-b-1280.mp4"),
  turnLoops: true,
  poster: withBase("/vera/robot/robot-a-poster.jpg"),
  portrait: {
    pickup: withBase("/vera/robot/robot-a-720x1280.mp4"),
    turn: withBase("/vera/robot/robot-b-720x1280.mp4"),
    poster: withBase("/vera/robot/robot-a-poster-720x1280.jpg"),
  },
  cropX: 0.42,
  homeThumb: withBase("/office/night-800.webp"),
};

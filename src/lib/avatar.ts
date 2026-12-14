/**
 * The through-line character.
 *
 * She is not hero decoration. The person you watch finish a call on the
 * landing page is the same face, same name, and same voice you then talk to in
 * the voice studio. That closes the loop between the ad and the product —
 * without it the hero is a video and the demo is an unrelated widget.
 *
 * Two things follow from this and should not be quietly dropped:
 *
 *   1. Higgsfield **Soul ID** is required, not optional. She appears in the
 *      hero clips, the persona cards, and the OG image; face drift between
 *      shots is far more noticeable on a human than on an object.
 *   2. Every demo assistant in Vapi must use the SAME ElevenLabs voice —
 *      the custom one. A persona changes her job, never her voice. If the
 *      realtor and the dental receptionist sound like different people, the
 *      whole conceit collapses on the visitor's second click.
 *
 * Name is deliberately ordinary and quietly ironic: "Vera" reads as a real
 * receptionist, and means "true" — which is the joke the reveal line lands.
 */

export const AVATAR = {
  name: "Vera",
  title: "AI assistant, front desk, after hours",

  /**
   * The reveal, spoken to camera at the end of clip B. Kept here so the VO
   * script, the on-screen kinetic type, and the OG description cannot drift
   * apart.
   */
  revealLine: "I'm an AI receptionist, and I tell every caller.",

  /**
   * Vera's voice: Vapi's 11labs preset "sarah" (Chief, 14 Dec 2026). MUST
   * match the voice on every demo assistant in Vapi and on the reel VO.
   * Front Desk (3e56e6d2) already uses it; Realtor (7924e3f2) is still on
   * another voice until its Vapi config is switched.
   */
  voiceId: "sarah" as string | null,

  /** Portrait for persona cards and OG. Generated from her Soul ID. */
  portraitSrc: null as string | null,
} as const;

/**
 * The live voice demo (Vapi, in the browser).
 *
 * CALLS_ON is false on the GitHub Pages export (NEXT_PUBLIC_VOICE_CALLS=off,
 * see next.config.ts): no public key ships, the SDK is aliased to a stub, and
 * every "Talk to Vera" surface becomes "Book a call" or a quiet
 * coming-soon note. The :8443 build keeps calls on.
 */
export const CALLS_ON = process.env.NEXT_PUBLIC_VOICE_CALLS !== "off";

/** Each demo call is capped (about $0.15 a call), set per call at start. */
export const DEMO_MAX_SECONDS = 60;

export const DEMO_LIMIT_NOTE = `Demo calls end after ${DEMO_MAX_SECONDS} seconds.`;
export const DEMO_ENDED_LINE = "That's the demo. Book a call to hear Vera on your own number.";
export const DEMO_SOON_NOTE = "Live demo coming soon";

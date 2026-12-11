/**
 * Demo persona registry.
 *
 * SECURITY — read before changing:
 * Each persona maps to its own Vapi assistant, configured server-side in the
 * Vapi dashboard. The browser sends ONLY an assistant id.
 *
 * Do NOT switch this to a single assistant with client-side
 * `assistantOverrides` carrying the system prompt. Anything in browser JS is
 * attacker-editable, and that pattern turns the account into an uncapped
 * public LLM billed to us, speaking in our cloned voice.
 *
 * Assistant ids are not secrets — they are useless without the public key,
 * and the public key is designed to be public. The protection that actually
 * matters is per-assistant `maxDurationSeconds` plus a hard account budget
 * cap in Vapi. See _research/RESEARCH.md §5.3.
 */

export type Persona = {
  slug: string;
  /** Chip label. */
  name: string;
  /** The business this agent belongs to, shown under the name. */
  role: string;
  /** One line of what it does on the call — sets caller expectations. */
  blurb: string;
  /** Suggested opening lines for the visitor to try. */
  prompts: string[];
  /**
   * Vapi assistant id. `null` = not built yet; the UI renders the chip
   * disabled rather than failing at call time.
   */
  assistantId: string | null;
};

export const PERSONAS: Persona[] = [
  {
    slug: "realtor",
    name: "Realtor",
    role: "Residential brokerage",
    blurb:
      "Qualifies buyers and sellers, answers listing questions, and books the showing.",
    prompts: [
      "I saw a listing on Maple Street, is it still available?",
      "I'm thinking about selling — what's my house worth?",
      "Can I see it this Saturday?",
    ],
    // "Talking Website - Realtor (Generic)"
    assistantId: "7924e3f2-2b92-4e5e-aca2-fcf9901e6a32",
  },
  {
    slug: "real-estate-receptionist",
    name: "Front Desk",
    role: "Real estate office",
    blurb:
      "Answers every call, screens out the noise, forwards only what matters.",
    prompts: [
      "Is Kay available right now?",
      "I need to reschedule my closing.",
      "What are your office hours?",
    ],
    // "Real Estate Receptionist"
    assistantId: "3e56e6d2-253b-4a77-8214-5c2525f0780d",
  },
  {
    slug: "dental",
    name: "Dental Receptionist",
    role: "Dental practice",
    blurb:
      "Books cleanings, handles insurance questions, triages emergencies to a human.",
    prompts: [
      "I chipped a tooth, can I come in today?",
      "Do you take Delta Dental?",
      "I need to move my cleaning to next week.",
    ],
    assistantId: null,
  },
  {
    slug: "restaurant",
    name: "Restaurant Host",
    role: "Full-service dining",
    blurb: "Takes reservations, quotes wait times, answers the menu questions.",
    prompts: [
      "Table for four at seven tonight?",
      "Do you have gluten-free options?",
      "How long is the wait right now?",
    ],
    assistantId: null,
  },
  {
    slug: "clinic",
    name: "Clinic Intake",
    role: "Medical practice",
    blurb:
      "Collects intake details, confirms coverage, and routes urgent calls to staff.",
    prompts: [
      "I need to book a physical.",
      "Are you accepting new patients?",
      "Can you refill my prescription?",
    ],
    assistantId: null,
  },
];

export const LIVE_PERSONAS = PERSONAS.filter((p) => p.assistantId !== null);

export function getPersona(slug: string): Persona | undefined {
  return PERSONAS.find((p) => p.slug === slug);
}

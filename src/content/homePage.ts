/**
 * The landing page (Chief, 18 Dec 2026): a full-screen particle word per
 * service, each one a link to its page, then short blocks. No prices anywhere.
 */
export const LANDING = {
  title: "Work keeps coming in.",
  accent: "Even when you're under a sink.",
  /** Per service: a big particle word and a smaller particle phrase at its
   *  lower right, read together as one line (Chief's words, 18 Dec). */
  words: [
    { word: "24/7", sub: "Customer service", tab: "AI Receptionist", href: "/ai-receptionist", name: "AI receptionist", line: "Picks up when you can't." },
    { word: "Scale", sub: "Without stress", tab: "Text-back", href: "/crm", name: "Text-back and follow-up", line: "Every lead hears back in minutes." },
    { word: "Confidence", sub: "Facing the world", tab: "Website", href: "/websites", name: "Websites", line: "Built so people call." },
    { word: "Increase", sub: "Revenue stream", tab: "Google Ads", href: "/ads", name: "Google Ads", line: "Searches that turn into calls." },
    { word: "Focus", sub: "On important tasks", tab: "Paperwork", href: "/automations", name: "Office paperwork", line: "One email with what needs you today." },
  ],
  about: "We're Indielabs, a small team in Kansas City. We set up and run the phone, follow-up, website and ads for local service businesses.",
  services: [
    { href: "/ai-receptionist", title: "AI receptionist", line: "Vera answers the calls you can't get to, day or night, books the job and texts you the details. She's an AI assistant, and she tells callers so." },
    { href: "/crm", title: "Text-back and follow-up", line: "Missed callers and form leads get a text in minutes. Estimates get a polite nudge until they book or say no." },
    { href: "/websites", title: "Websites", line: "Fast on phones, with your number at the top. You own the code and the domain." },
    { href: "/ads", title: "Google Ads", line: "We run your ads and Business Profile. You set the budget and pay Google directly." },
    { href: "/automations", title: "Office paperwork", line: "One email each morning with what needs you. The rest gets filed." },
  ],
  steps: [
    { title: "A 15-minute call.", line: "Tell us what's slipping. We'll say straight if we can help." },
    { title: "We set it up.", line: "Usually in about a week. You keep your number." },
    { title: "Jobs come to your phone.", line: "Each booking arrives as a text." },
  ],
  closing: "Who answers your phone after hours?",
};

/** The paper work order: our one signature visual. It is what a booked job
 *  looks like, so it appears where a job gets booked (hero, example call). */
export const ORDER = {
  business: "Reyes Plumbing",
  label: "Vera · 9:44 PM",
  lines: [
    "“My water heater's leaking. Can someone come tomorrow?”",
    "Water heater leak",
    "Thu 8:00 AM",
    "Mike A. · Overland Park",
  ],
  stamp: "Booked",
  caption: "Example. The business and names are made up.",
};

/**
 * Proof: the one real thing on the page. Chief picks which; until it is real
 * this stays null and nothing renders (no stock, no AI faces, no fake quote).
 * - recording: a real Vera call (audio in /public) and a short transcript.
 * - photo: a real owner or founder photo with name, business and town.
 */
export type Proof =
  | {
      kind: "recording";
      title: string;
      audio: string;
      duration: string;
      transcript: { who: string; text: string }[];
      note: string;
    }
  | {
      kind: "photo";
      photo: string;
      alt: string;
      name: string;
      role: string;
      quote?: string;
    };

export const PROOF: Proof | null = null;


/** The one scroll moment. Illustrative and labelled as such. */
export const EXAMPLE_CALL = {
  eyebrow: "Example call",
  title: "Here's what happens when you can't pick up.",
  note: "Example. The business, names and times are made up.",
  steps: [
    { at: "9:42 PM", label: "You can't get to the phone. Vera picks up." },
    { at: "9:44 PM", label: "The job is booked." },
    { at: "9:44 PM", label: "You get a text." },
  ],
  caller: "Mike · Overland Park",
  lines: [
    { who: "Vera", text: "Reyes Plumbing, this is Vera, the AI assistant. How can I help?" },
    { who: "Mike", text: "My water heater's leaking. Can someone come tomorrow?" },
    { who: "Vera", text: "I can get a plumber to you Thursday at 8 AM. Does that work, and what's the address?" },
    { who: "Mike", text: "Yes. 1408 West 79th Street." },
  ],
  order: {
    business: "Reyes Plumbing",
    lines: ["Water heater leak", "Thu 8:00 AM", "Mike A. · Overland Park"],
    stamp: "Booked",
  },
  text: {
    from: "Reyes Plumbing · via Vera",
    body: "New job booked: Mike A., water heater leak, Thu 8:00 AM. Call notes inside.",
  },
};








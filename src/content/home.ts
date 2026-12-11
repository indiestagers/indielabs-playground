/**
 * Home page copy. The night shift is a sequence of moments between closing
 * time and opening time, each one a service doing its job while the owner
 * sleeps. Times are illustrative; the work shown is what each service
 * actually does (no client names, no invented results).
 */

export type ShiftScene = {
  /** Minutes after midnight; 18:00 is 1080, next-day times add 1440. */
  at: number;
  service: string;
  href: string;
  label: string;
  line: string;
  card:
    | { kind: "call"; caller: string; says: string; outcome: string }
    | { kind: "auction"; query: string; bid: string; outcome: string }
    | { kind: "followup"; lead: string; waiting: string; text: string }
    | { kind: "inbox"; count: number; lines: string[] }
    | { kind: "site"; url: string; outcome: string }
    | { kind: "stub"; business: string; no: string; lines: string[]; stamp: string };
};

export const HERO = {
  eyebrow: "Indielabs · For local service businesses",
  title: "Your phone rings at 2:47 AM. Somebody answers.",
  accent: "Even when you're asleep.",
  sub: "Vera answers the call, books the job and texts you the details. Your ads, follow-up and website run the same way. Pay once and own it, or let us run it month to month.",
  disclosure: "Vera is an AI assistant, and she tells callers so.",
};

export const SHIFT: ShiftScene[] = [
  {
    at: 18 * 60 + 4,
    service: "websites",
    href: "/websites",
    label: "Website",
    line: "Someone finds your site on their phone. The call button is right at the top.",
    card: {
      kind: "site",
      url: "reyesplumbing.com",
      outcome: "Tap to call → Vera answers",
    },
  },
  {
    at: 19 * 60 + 40,
    service: "ads",
    href: "/ads",
    label: "Google Ads",
    line: "Someone searches for exactly what you do. Your ad is there.",
    card: {
      kind: "auction",
      query: "emergency plumber near me",
      bid: "Your ad shows up",
      outcome: "They fill in the form",
    },
  },
  {
    at: 19 * 60 + 41,
    service: "crm",
    href: "/crm",
    label: "Follow-up",
    line: "The form gets a text back tonight, not tomorrow morning.",
    card: {
      kind: "followup",
      lead: "Sam K. · website form",
      waiting: "Sent 7:40 PM · leaking water heater",
      text: "Hi Sam, this is Reyes Plumbing. Thanks for reaching out. Want us to hold a slot tomorrow morning?",
    },
  },
  {
    at: 24 * 60 + 2 * 60 + 47,
    service: "ai-receptionist",
    href: "/ai-receptionist",
    label: "AI receptionist",
    line: "A pipe bursts. Vera picks up, says what she is, and books it.",
    card: {
      kind: "stub",
      business: "Reyes Plumbing",
      no: "0247",
      lines: [
        "“Hi, I'm Vera, an AI assistant for Reyes Plumbing.”",
        "Burst pipe, water shut off",
        "Address taken",
        "Today 7:30 AM slot held",
      ],
      stamp: "Booked 2:47 AM",
    },
  },
  {
    at: 24 * 60 + 5 * 60 + 12,
    service: "automations",
    href: "/automations",
    label: "Email summary",
    line: "The overnight inbox, sorted: 63 emails in, 6 that need you.",
    card: {
      kind: "inbox",
      count: 63,
      lines: [
        "Reply to the Ortiz invoice question",
        "Approve Saturday's supply order",
        "Two new reviews, both five stars",
      ],
    },
  },
  {
    at: 24 * 60 + 6 * 60 + 40,
    service: "ai-receptionist",
    href: "/ai-receptionist",
    label: "AI receptionist",
    line: "A clinic patient moves an appointment before the doors open.",
    card: {
      kind: "call",
      caller: "Incoming call · Northside Family Clinic",
      says: "“Can I move my 9:40 to Friday?”",
      outcome: "Moved to Friday, 9:40 AM. Front desk notified.",
    },
  },
];

/** Dawn: what the night left on the desk. Illustrative, one per trade. */
export const BOOKED = [
  {
    business: "Hart Realty",
    no: "2318",
    lines: ["Showing request, 418 Maple St", "Saturday 11:00 AM, pre-approved buyer"],
    stamp: "Booked 11:18 PM",
  },
  {
    business: "Reyes Plumbing",
    no: "0247",
    lines: ["Burst pipe, water shut off", "Today 7:30 AM slot held"],
    stamp: "Booked 2:47 AM",
  },
  {
    business: "Northside Family Clinic",
    no: "0640",
    lines: ["Moved Mrs. Ortiz from Thursday", "Friday 9:40 AM, front desk notified"],
    stamp: "Booked 6:40 AM",
  },
];

export const ABOUT = {
  eyebrow: "Who we are",
  title: "A small studio that builds the boring, profitable part.",
  body: [
    "Most businesses don't need an AI strategy. They need the phone answered at 7 PM on a Sunday, the quote followed up, and a website that doesn't embarrass them.",
    "We set it up, connect it to the tools you already use, and stay on the hook when something breaks. No dashboards to learn. You get the result and a plain report of what happened.",
  ],
  principles: [
    { k: "Yours to keep", v: "Hand-over builds go in accounts in your name. A website is yours either way, code and domain." },
    { k: "Real voice, real limits", v: "Vera hands off the calls you tell her to, and says she is an AI assistant." },
    { k: "Proof first", v: "Talk to the receptionist yourself before you pay a cent." },
  ],
};

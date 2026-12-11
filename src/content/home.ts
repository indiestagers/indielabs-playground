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
    | { kind: "site"; url: string; outcome: string };
};

export const HERO = {
  eyebrow: "Indielabs · AI for businesses without a tech team",
  title: "Your business, after you close.",
  accent: "We built the night shift.",
  sub: "Calls answered, ads run, leads chased, inbox sorted and a website that works while you sleep. Set up by us, owned by you.",
};

export const SHIFT: ShiftScene[] = [
  {
    at: 18 * 60 + 2,
    service: "ai-receptionist",
    href: "/ai-receptionist",
    label: "AI receptionist",
    line: "You lock up. The phone doesn't stop.",
    card: {
      kind: "call",
      caller: "Incoming call",
      says: "“Water's coming through the ceiling. Can someone come tonight?”",
      outcome: "Emergency. Forwarded to the on-call tech.",
    },
  },
  {
    at: 23 * 60 + 42,
    service: "ai-receptionist",
    href: "/ai-receptionist",
    label: "AI receptionist",
    line: "Vera books Thursday at ten, then texts you the details.",
    card: {
      kind: "call",
      caller: "Incoming call",
      says: "“Do you do estimates for a full bathroom?”",
      outcome: "Booked Thursday, 10:00 AM. Summary sent.",
    },
  },
  {
    at: 24 * 60 + 70,
    service: "ads",
    href: "/ads",
    label: "Google Ads",
    line: "Someone searches for exactly what you do.",
    card: {
      kind: "auction",
      query: "emergency plumber near me",
      bid: "Your ad shows first",
      outcome: "Tap to call → answered by Vera",
    },
  },
  {
    at: 24 * 60 + 3 * 60 + 30,
    service: "crm",
    href: "/crm",
    label: "Follow-up",
    line: "A quote from Monday is still waiting. It gets a nudge.",
    card: {
      kind: "followup",
      lead: "Dana R. · bathroom estimate",
      waiting: "Quote sent 3 days ago · no reply",
      text: "Hi Dana, just checking you got the quote. Want me to hold Thursday for you?",
    },
  },
  {
    at: 24 * 60 + 6 * 60 + 15,
    service: "automations",
    href: "/automations",
    label: "Email summary",
    line: "Forty-seven emails become three things to do.",
    card: {
      kind: "inbox",
      count: 47,
      lines: [
        "Reply to the Ortiz invoice question",
        "Approve Saturday's supply order",
        "Two new reviews, both five stars",
      ],
    },
  },
  {
    at: 24 * 60 + 7 * 60 + 58,
    service: "websites",
    href: "/websites",
    label: "Website",
    line: "Before you open, a new customer has already found you.",
    card: {
      kind: "site",
      url: "yourbusiness.com",
      outcome: "Book online → Thursday, 2:00 PM",
    },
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
    { k: "Real voice, real limits", v: "Vera knows when to hand a call to a human, and does." },
    { k: "Proof first", v: "Talk to the receptionist yourself before you pay a cent." },
  ],
};

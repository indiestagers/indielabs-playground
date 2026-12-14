/**
 * Home page copy (simple version, 13 Dec 2026). Seven short blocks, one idea
 * each; the detail lives on the service pages. Written for an owner reading
 * on a phone at lunch: what we do, what it costs, how to start.
 * Copy draft and owner test: ~/DIVA/work/20261213-indielabs-simple-home/.
 */

export const HOME_HERO = {
  /** Who we are, above the headline (Chief, 14 Dec): a tagline, then one plain
   *  line. Options and Codex's owner-read critique: copy.md in the work folder. */
  intro: {
    tagline: "The front office you never had to hire.",
    line: "We're Indielabs. We set up and run your phone answering, website and Google ads.",
  },
  title: "Work keeps coming in.",
  accent: "Even when you're under a sink.",
  sub: "Vera, our AI receptionist, picks up the calls you can't get to and books the job, and we build your website, run your Google ads and follow up with leads by text.",
  price: "Plans from $297 a month. Month to month.",
  disclosure: "Vera is an AI assistant, and she tells callers so.",
  sample: "New job booked: Mike A., water heater leak, Thursday 8:00 AM. He called at 9:42 PM. Call notes inside.",
  /** Where we are. Shown under the buttons. */
  locality: "Based in Kansas City. We set it up with you, by phone or in person.",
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

export const HOME_PROBLEMS = {
  eyebrow: "Sound familiar?",
  lines: [
    "You miss calls while you're on a job.",
    "Leads fill in a form and never hear back.",
    "Your website doesn't make the phone ring.",
  ],
  after: "Some of those people just call the next name on Google.",
};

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

/** The one stat on the home page. */
export const HOME_STAT = {
  stat: "28%",
  problem: "of calls to businesses go unanswered.",
  source: { label: "CallRail, 2025", url: "https://www.callrail.com/blog/missed-calls-costing-your-business" },
};

export const HOME_SERVICES = {
  eyebrow: "What we do",
  title: "Start with your phone.",
  accent: "Add the rest when you're ready.",
  /** items[0] is the main service and gets the big card. */
  items: [
    {
      href: "/ai-receptionist",
      title: "Answer your calls",
      line: "Vera picks up day and night, books the job and texts you.",
    },
    {
      href: "/websites",
      title: "A website that brings calls",
      line: "Quick on phones, with the call button right at the top.",
    },
    {
      href: "/ads",
      title: "Google ads, managed for you",
      line: "You set the budget and pay Google directly. We run the ads.",
    },
    {
      href: "/crm",
      title: "Follow-up so nobody slips",
      line: "People who called or filled in your form get a text back.",
    },
    {
      href: "/automations",
      title: "Office paperwork",
      line: "One email each morning with what needs you, and what can wait.",
    },
  ],
};

export const HOME_STEPS = {
  eyebrow: "How it starts",
  title: "Three steps. No new software.",
  steps: [
    { title: "A 15-minute call.", line: "You tell us what's slipping. We tell you straight if we can help." },
    { title: "We set it up.", line: "Usually in about a week. You don't have to learn anything new." },
    { title: "Jobs come to your phone.", line: "Each new call or booking arrives as a text." },
  ],
};

export const HOME_PRICES = {
  eyebrow: "What it costs",
  title: "What it costs.",
  accent: "Month to month. Cancel any time.",
  /** Plain terms, right next to the prices. */
  terms: "No long-term contract. Month to month. Cancel any time by phone or email.",
  /** Which plan to start with, and why each one. */
  start: "Start with Answer. Upgrade to Grow when you want more calls.",
  why: {
    answer: "For you if jobs slip away because nobody picks up.",
    grow: "For you if you also need more people calling in the first place.",
  } as Record<string, string>,
  website: "Just need a website? {build} to build, then {care} a month for hosting and care.",
};

export const HOME_ABOUT = {
  eyebrow: "Who we are",
  title: "A small team in Kansas City you can call.",
  body: "We set it up, keep it running and pick up the phone when something's off.",
  /** Leave null until Chief gives a real name and photo. Nothing renders then. */
  founder: null as null | { name: string; role: string; photo: string },
};

export const HOME_FAQ = [
  {
    q: "Does Vera take every call?",
    a: "She picks up the calls you can't get to, after the number of rings you choose. If you'd rather, she can take every call.",
  },
  {
    q: "What if Vera can't help a caller?",
    a: "She takes a message and texts it to you, or passes the call to a number you pick. You set those rules with us.",
  },
  {
    q: "Does Vera sound like a robot?",
    a: "She sounds like a calm person on the phone, and she tells callers she's an AI assistant. You hear her before you pay anything.",
  },
  {
    q: "What happens to my phone number?",
    a: "You keep it. Calls you can't get to are passed on to Vera. If you stop, the calls simply ring through to you again.",
  },
  {
    q: "Do I own it?",
    a: "Your website is yours, code and domain. Who holds which accounts depends on the plan, and it's written into your agreement.",
  },
];

export const HOME_CLOSING = {
  title: "Who answers your phone after hours?",
};

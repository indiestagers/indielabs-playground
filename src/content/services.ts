/**
 * The services, in revenue order. All service copy lives here. Pages, the
 * home index, the footer and the note-to-cards scene all read this list, so
 * a service can never be described two different ways.
 */

/** "We spotted this → so we built this." `stat` must be real and sourced. */
export type Chip = {
  /** The problem, in the customer's words. */
  problem: string;
  /** The number that proves it, e.g. "1 in 4". Never invented. */
  stat: string;
  source: { label: string; url: string };
  /** What we built in answer. */
  fix: string;
};

export type Service = {
  slug: string;
  href: string;
  /** Short nav label. */
  nav: string;
  name: string;
  kicker: string;
  headline: string;
  accent: string;
  /** One or two sentences. */
  summary: string;
  /** Home index call to action: names what the linked page lets you see or do. */
  action: string;
  /** Same, for builds with the live voice demo off (optional). */
  actionNoCalls?: string;
  /** What you get, three short lines. */
  includes: string[];
  chips: Chip[];
  /** Websites: a phone mock instead of the paper work order. */
  phone?: { business: string; line: string; call: string; note: string; caption: string; services: string[] };
  /** The hero's paper work order: what this service leaves on your desk. */
  order?: { title?: string; label: string; business: string; lines: string[]; stamp: string; caption: string };
};

export const SERVICES: Service[] = [
  {
    slug: "ai-receptionist",
    href: "/ai-receptionist",
    nav: "AI Receptionist",
    name: "AI receptionist",
    kicker: "AI receptionist",
    headline: "A missed call can be a missed job.",
    accent: "Vera answers, day or night.",
    action: "Talk to Vera. She'll pick up.",
    actionNoCalls: "Meet Vera. She picks up after hours.",
    summary: "Vera answers in your business name, books the visit and texts you the details.",
    includes: ["Answers in your business name, 24/7", "Books into your calendar", "Sends emergencies straight to you"],
    chips: [],
  },
  {
    slug: "ads",
    href: "/ads",
    nav: "Ads",
    name: "Google Ads",
    kicker: "Google Ads and Business Profile",
    headline: "Turn Google searches into booked jobs.",
    accent: "And see what each one cost.",
    action: "Watch a search become a call",
    summary: "We run your Google Ads and Business Profile. Vera answers the calls they bring in.",
    includes: ["Ads set up and run in your own account", "Business Profile kept fresh", "One plain report a month"],
    order: {
      title: "Monthly report",
      label: "Last month",
      business: "Reyes Plumbing · March",
      lines: ["Calls from ads: 46", "Booked jobs: 19", "Ad budget paid straight to Google", "Two search terms cut"],
      stamp: "Report",
      caption: "Example. The business and figures are made up.",
    },
    chips: [],
  },
  {
    slug: "crm",
    href: "/crm",
    nav: "Text-back and follow-up",
    name: "Text-back and follow-up",
    kicker: "Text-back and follow-up",
    headline: "Reply while the lead is still interested.",
    accent: "Without living on your phone.",
    action: "See how follow-up works",
    order: {
      label: "Follow-up · 9:43 PM",
      business: "Reyes Plumbing",
      lines: ["Dana R. · missed call", "“Sorry we missed you. When suits you?”", "Dana: “Thursday morning?”", "Thu 10:00 AM · Dana confirmed"],
      stamp: "Booked",
      caption: "Example. The business and names are made up.",
    },
    summary: "Texts go out in your name, on a schedule you approve. They stop when people book, say no or opt out.",
    includes: ["Missed calls, forms and ad leads in one list", "Estimate follow-ups", "A review request after every job"],
    chips: [],
  },
  {
    slug: "websites",
    href: "/websites",
    nav: "Websites",
    name: "Websites",
    kicker: "Websites",
    headline: "A website that makes it easy to call.",
    accent: "Fast, with your number at the top.",
    action: "Step inside a site we built",
    summary: "Custom sites built for phones. We write the words with you and test every page on a real phone.",
    includes: ["Up to five pages, phone first", "Designed for your business, not a template", "You own the code and the domain"],
    phone: {
      business: "Reyes Plumbing",
      line: "Water heaters, drains and leaks. Overland Park, Olathe and Lenexa.",
      call: "Call (913) 555-0142",
      note: "Open today until 9 PM",
      caption: "Example: the top of a trades site, on a phone.",
      services: ["Water heaters", "Drains and sewer", "Leak repair"],
    },
    chips: [],
  },
  {
    slug: "automations",
    href: "/automations",
    nav: "Office paperwork",
    name: "Office paperwork",
    kicker: "Office paperwork",
    headline: "Get your evenings back.",
    accent: "One email each morning: what needs you today.",
    action: "See a morning summary",
    order: {
      title: "Morning summary",
      label: "6:00 AM",
      business: "47 emails overnight",
      lines: ["Reply to Ana Ortiz: last spring's job", "Approve Saturday's supply order", "Insurance renews Friday", "44 others filed, nothing urgent"],
      stamp: "3 to do",
      caption: "Example. A made-up inbox.",
    },
    summary: "What can wait gets filed. Ask your own files a question and get the answer with its source.",
    includes: ["A morning email: what needs you, what can wait", "Answers from your own files", "Works with the tools you already use"],
    chips: [],
  },
];

export function serviceBySlug(slug: string): Service {
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
}

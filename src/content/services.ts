import type { PlanSlug } from "./plans";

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
  /** ≤ 30 words. */
  summary: string;
  /** Home index call to action: names what the linked page lets you see or do. */
  action: string;
  /** Same, for builds with the live voice demo off (optional). */
  actionNoCalls?: string;
  includes: string[];
  planSlug?: PlanSlug;
  chips: Chip[];
  /** Short pages: what's already in a plan, and what is quoted on its own. */
  short?: { inPlan: string[]; quoted: string[]; extra?: string };
  /** Websites: a phone mock instead of the paper work order. */
  phone?: { business: string; line: string; call: string; note: string; caption: string; services: string[] };
  /** The hero's paper work order: what this service leaves on your desk. */
  order?: { title?: string; label: string; business: string; lines: string[]; stamp: string; caption: string };
};

export const SERVICES: Service[] = [
  {
    slug: "ai-receptionist",
    href: "/ai-receptionist",
    nav: "Receptionist",
    name: "AI receptionist",
    kicker: "AI receptionist",
    headline: "A missed call can be a missed job.",
    accent: "Vera answers, day or night.",
    action: "Talk to Vera. She'll pick up.",
    actionNoCalls: "Meet Vera. She picks up after hours.",
    summary:
      "Vera picks up in your business name, says she's an AI assistant, takes the details and books the visit. You get the job on paper.",
    includes: [
      "Answers in your business name, 24/7",
      "Books into your calendar",
      "Sends emergencies straight to you",
      "Texts back callers you missed",
    ],
    planSlug: "answer",
    chips: [
    ],
  },
  {
    slug: "ads",
    href: "/ads",
    nav: "Ads",
    name: "Google ads",
    kicker: "Google ads and Business Profile",
    headline: "Turn Google searches into booked jobs.",
    accent: "See what you spent and what it brought in.",
    action: "Watch a search become a call",
    summary:
      "Ads come in the Grow plan, with Vera and a new website. We run your Google Ads and Business Profile, and the calls they bring in get answered and logged.",
    includes: [
      "Local Services or Search ads, set up and run",
      "Business Profile kept fresh: photos, posts, review replies",
      "Ad calls answered by Vera and logged",
      "A monthly report in plain English: calls, leads, spend",
    ],
    planSlug: "grow",
    order: {
      title: "Monthly report",
      label: "Last month",
      business: "Reyes Plumbing · March",
      lines: ["Ad spend: $1,840, paid to Google", "Calls from ads: 46", "Booked jobs: 19", "Ad spend per booked job: $97"],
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
    headline: "Follow up while the lead is still interested.",
    accent: "Without living on your phone.",
    action: "See how follow-up works",
    short: {
      inPlan: ["Text-back for missed calls", "Estimate follow-ups", "The same review request after every job"],
      extra: "Answer covers missed calls. The extra work brings your form, email and ad leads into the same follow-up.",
      quoted: ["One list for calls, forms and ad leads", "Follow-up by email as well as text", "A campaign to past customers, after a permission check"],
    },
    order: {
      label: "Follow-up · 9:43 PM",
      business: "Reyes Plumbing",
      lines: ["“Thanks for your request. Still want Thursday at 10?”", "Dana R. · missed call", "Replied: yes, 10 works", "Thu 10:00 AM"],
      stamp: "Booked",
      caption: "Example. The business and names are made up.",
    },
    summary:
      "Replies and reminders go out in your name, on a schedule you approve, and stop when they book, say no or opt out.",
    includes: [
      "Calls, forms and ad leads in one list",
      "Follow-up texts and emails on a schedule you approve",
      "Estimate reminders, and the same review request for every finished job",
      "A morning list of who needs a personal call",
    ],
    chips: [],
  },
  {
    slug: "websites",
    href: "/websites",
    nav: "Websites",
    name: "Websites",
    kicker: "Websites",
    headline: "A website that makes it easy to call.",
    accent: "Quick to load, with your number at the top.",
    action: "Step inside a site we built",
    summary:
      "Custom sites built to get you calls. Ember & Oak, our concept build for a coffee roaster, shows the standard.",
    includes: [
      "Up to five pages, designed for phones first",
      "A design that looks like your business, not a template",
      "Fast: we test every page before you see it",
      "You own the code and the domain",
    ],
    planSlug: "signature",
    phone: {
      business: "Reyes Plumbing",
      line: "Water heaters, drains and leaks. Overland Park, Olathe and Lenexa.",
      call: "Call (913) 555-0142",
      note: "Open today until 9 PM",
      caption: "Example: the top of a trades site, on a phone.",
      services: ["Water heaters", "Drains and sewer", "Leak repair"],
    },
    order: {
      label: "Site checklist",
      business: "Every site we build",
      lines: ["Call button at the top of every page", "Services and towns in plain words", "Tested on a mid-range phone", "Domain in your name"],
      stamp: "Done",
      caption: "What we check before you see it.",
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
    accent: "Let the inbox and the paperwork sort themselves.",
    action: "See a morning summary",
    short: {
      inPlan: [],
      quoted: ["A morning email: what needs you, what can wait", "Answers from your own files, with the page they came from", "Quotes and invoices tidied from your notes"],
    },
    order: {
      title: "Morning summary",
      label: "6:00 AM",
      business: "47 emails overnight",
      lines: ["Reply to Ana Ortiz: last spring's job", "Approve Saturday's order ($612)", "Insurance renews Friday", "44 others filed, nothing urgent"],
      stamp: "3 to do",
      caption: "Example. A made-up inbox.",
    },
    summary:
      "One email each morning with what needs you and what can wait. Plus answers from your own files, with the page they came from.",
    includes: [
      "A morning email summary: what needs you, what can wait",
      "Ask your own documents and data a question, get a cited answer",
      "Connected to the tools you already use",
    ],
    chips: [],
  },
];

export function serviceBySlug(slug: string): Service {
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
}

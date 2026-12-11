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
  includes: string[];
  planSlug?: PlanSlug;
  chips: Chip[];
};

export const SERVICES: Service[] = [
  {
    slug: "ai-receptionist",
    href: "/ai-receptionist",
    nav: "Receptionist",
    name: "AI receptionist",
    kicker: "AI receptionist",
    headline: "Every call answered.",
    accent: "Even the ones at 11 PM.",
    summary:
      "Vera picks up, answers questions, books the job and texts you the details. Callers hear a natural voice; you get the lead.",
    includes: [
      "Answers in your business name, 24/7",
      "Books into your calendar",
      "Sends emergencies straight to you",
      "Texts back missed calls within a minute",
    ],
    planSlug: "answer",
    chips: [],
  },
  {
    slug: "ads",
    href: "/ads",
    nav: "Ads",
    name: "Google Ads + Profile",
    kicker: "Google Ads + Business Profile",
    headline: "Ads that end in a phone call.",
    accent: "Not in a report you don't read.",
    summary:
      "We run your Google Ads and Business Profile, and every click that turns into a call gets answered and logged.",
    includes: [
      "Local Services or Search ads, set up and run",
      "Business Profile kept fresh: photos, posts, review replies",
      "Every ad call answered by Vera and logged",
      "A monthly report in plain English: calls, leads, spend",
    ],
    planSlug: "grow",
    chips: [],
  },
  {
    slug: "crm",
    href: "/crm",
    nav: "CRM",
    name: "Leads + follow-up",
    kicker: "Lead pipeline + follow-up",
    headline: "No lead goes cold.",
    accent: "The follow-up happens without you.",
    summary:
      "Every call, form and ad lead lands in one list, and the texts and reminders go out on schedule until they book or say no.",
    includes: [
      "Calls, forms and ad leads in one list",
      "Follow-up texts and emails on a schedule you approve",
      "Estimate reminders and review requests after the job",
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
    headline: "A site people remember.",
    accent: "And one that loads fast on a phone.",
    summary:
      "Custom sites built around one idea that suits your business. Ember & Oak, our concept build for a coffee roaster, shows the standard.",
    includes: [
      "Up to five pages, designed for phones first",
      "One stand-out effect that suits your business",
      "Fast: we test every page before you see it",
      "You own the code and the domain",
    ],
    planSlug: "signature",
    chips: [],
  },
  {
    slug: "automations",
    href: "/automations",
    nav: "Automations",
    name: "Smaller automations",
    kicker: "Smaller automations",
    headline: "The busywork, handled.",
    accent: "Quietly, every morning.",
    summary:
      "Email summaries, answers from your own documents and data, and content that drafts itself for you to approve.",
    includes: [
      "A morning email summary: what needs you, what can wait",
      "Ask your own documents and data a question, get a cited answer",
      "Posts and newsletters drafted for you to approve",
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

/**
 * Plans and prices: the ONE place they live.
 *
 * Every price on the site is read from this file. Change a number here and it
 * changes on the home page, on the service pages and in the contact form's
 * plan field. Nothing else in `src/` may hard-code a dollar amount.
 *
 * These are proposals (internal plans sheet, 10 Dec 2026). While
 * PRICES_ARE_PROPOSALS is true the site prints a small "may change" line.
 */

export const PRICES_ARE_PROPOSALS = true;

export type PlanMode = "handover" | "managed";

export const PLAN_MODES: {
  id: PlanMode;
  label: string;
  short: string;
  explainer: string;
}[] = [
  {
    id: "handover",
    label: "Build it, hand it over",
    short: "Hand over",
    explainer:
      "You pay once. Running costs (calls, texts, hosting, ad budget) go on your own card, in accounts you own.",
  },
  {
    id: "managed",
    label: "Build it and run it",
    short: "We run it",
    explainer:
      "A smaller setup fee plus a monthly fee. We pay the running costs and keep it working. Ad budget stays on your card, with no markup. Month to month, cancel any time.",
  },
];

export type Price = {
  /** One-time fee, USD. */
  once: number;
  /** Monthly fee, USD. Omit for one-time only. */
  monthly?: number;
  /** What the one-time fee is called next to a monthly fee. Default "to set up". */
  onceLabel?: string;
  /** Name for the monthly part, e.g. "Care". */
  monthlyLabel?: string;
  /** Small print under the price in this mode. */
  note?: string;
};

export type PlanSlug = "answer" | "grow" | "signature";

export type Plan = {
  slug: PlanSlug;
  name: string;
  line: string;
  /** Which service page this plan belongs to. */
  service: string;
  price: Record<PlanMode, Price>;
  includes: string[];
};

export const PLANS: Plan[] = [
  {
    slug: "answer",
    name: "Answer",
    line: "An AI receptionist that picks up, day or night.",
    service: "ai-receptionist",
    price: {
      handover: {
        once: 1500,
        note: "Running costs on your card: about $37–59 a month at 300 call minutes.",
      },
      managed: {
        once: 497,
        monthly: 297,
        note: "Includes 300 call minutes a month; extra minutes $0.25.",
      },
    },
    includes: [
      "Answers calls 24/7, in your business name",
      "Sends emergencies straight to you or your on-call tech",
      "Texts back every missed call within a minute",
      "Logs each lead and texts you a summary after the call",
      "Follows up on unbooked estimates and asks for a review after the job",
      "Weekly report of calls and leads",
    ],
  },
  {
    slug: "grow",
    name: "Grow",
    line: "Answer, plus a new website and Google working for you.",
    service: "ads",
    price: {
      handover: {
        once: 3500,
        note: "You run the ads yourself after handover. Ad budget is always yours.",
      },
      managed: {
        once: 1997,
        monthly: 997,
        note: "Ad budget is always yours and never marked up.",
      },
    },
    includes: [
      "Everything in Answer",
      "A new website you own",
      "Google Business Profile managed: photos, posts, review replies",
      "Google Ads run for you (Local Services or Search)",
      "Monthly report: calls, leads, ad spend",
    ],
  },
  {
    slug: "signature",
    name: "Signature website",
    line: "A custom site with one effect people remember.",
    service: "websites",
    price: {
      handover: {
        once: 2500,
        note: "Domain and hosting on your card, about $1–20 a month.",
      },
      managed: {
        once: 2500,
        monthly: 129,
        monthlyLabel: "Care",
        onceLabel: "for the build",
        note: "Care: hosting, updates and an hour of edits a month. Extra work $75 an hour.",
      },
    },
    includes: [
      "Custom site, up to 5 pages, built for phones first",
      "One stand-out effect that suits your business",
      "Two rounds of changes",
      "You own the code and the domain",
    ],
  },
];

/**
 * Services sold without a fixed price yet. Shown as a quoted line under the
 * plans. Give one a `from` number here and the site prints "From $X" instead.
 */
export const QUOTED: {
  name: string;
  service: string;
  from?: number;
}[] = [
  { name: "Customer inquiries and automatic follow-up", service: "crm" },
  { name: "Email summaries", service: "automations" },
  { name: "Answers from your own documents and data", service: "automations" },
  { name: "Drafts for posts and newsletters", service: "automations" },
];

export const QUOTED_TERMS = "Quoted after a 20-minute call.";

export function planBySlug(slug: PlanSlug): Plan {
  const plan = PLANS.find((p) => p.slug === slug);
  if (!plan) throw new Error(`Unknown plan: ${slug}`);
  return plan;
}

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const formatUSD = (n: number) => usd.format(n);

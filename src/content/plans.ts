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
    id: "managed",
    label: "We run it, monthly",
    short: "We run it",
    explainer:
      "A one-time setup or build fee, then a monthly fee. We keep it running.",
  },
  {
    id: "handover",
    label: "Pay once, you run it",
    short: "Hand over",
    explainer:
      "You pay once and we hand it over. It runs in accounts you own: call, text and hosting costs go on your card, and you look after it from then on.",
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
  /** What's included, per mode: the two modes really are different jobs. */
  includes: Record<PlanMode, string[]>;
  /** At most 4 short lines for the home page (monthly view). */
  home: string[];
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
    includes: {
      handover: [
        "Answers the calls you can't get to, day and night, in your business name",
        "Books jobs into the times you open",
        "Sends urgent calls to you or your on-call tech",
        "Texts back missed calls",
        "Texts you a summary after each call",
        "Set up in accounts you own, then handed over",
      ],
      managed: [
        "Answers the calls you can't get to, day and night, in your business name",
        "Books jobs into the times you open",
        "Sends urgent calls to you or your on-call tech",
        "Texts back missed calls",
        "Texts you a summary after each call",
        "Follows up on estimates and asks every customer for a review",
        "Weekly report of calls and leads",
      ],
    },
    home: [
      "Answers the calls you can't get to, nights and weekends too",
      "Books the job, or takes a message",
      "Texts you each call, and texts back callers you missed",
      "Sends urgent calls to you or your on-call tech",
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
        note: "You run the ads yourself after handover. Google ad spend is extra, paid directly to Google.",
      },
      managed: {
        once: 1997,
        monthly: 997,
        note: "Google ad spend is extra, paid directly to Google. We never mark it up.",
      },
    },
    includes: {
      handover: [
        "Everything in Answer, handed over",
        "A new website you own, with no separate build fee",
        "Google Business Profile set up and tidied",
        "Google Ads account set up in your name, with a handover session",
      ],
      managed: [
        "Everything in Answer",
        "A new website you own, with no separate build fee",
        "Google Business Profile kept up: photos, posts, review replies",
        "Google Ads run for you (Local Services or Search)",
        "Monthly report: calls, leads, ad spend",
      ],
    },
    home: [
      "Everything in Answer",
      "A new website you own, with no separate build fee",
      "Your Google Business Profile kept up for you",
      "Google ads run for you. Ad spend is extra, paid to Google",
    ],
  },
  {
    slug: "signature",
    name: "Signature website",
    line: "A custom site built to get you calls.",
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
        note: "Care: hosting, updates and an hour of edits a month. Extra work $75 an hour. On Grow, a website is already included.",
      },
    },
    includes: {
      handover: [
        "Custom site, up to 5 pages, built for phones first",
        "A design that looks like your business, not a template",
        "Two rounds of changes",
        "You own the code and the domain",
      ],
      managed: [
        "Custom site, up to 5 pages, built for phones first",
        "A design that looks like your business, not a template",
        "Two rounds of changes",
        "You own the code and the domain",
      ],
    },
    home: [
      "Custom site, up to 5 pages, built for phones first",
      "Two rounds of changes",
      "Hosting, updates and an hour of edits a month",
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
];

export const QUOTED_TERMS = "Quoted after a 15-minute call.";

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

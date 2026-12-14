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
  /** The hero's paper work order: what this service leaves on your desk. */
  order?: { label: string; business: string; lines: string[]; stamp: string; caption: string };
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
      {
        stat: "28%",
        problem: "of calls to businesses go unanswered, by CallRail’s average.",
        source: { label: "CallRail, 2025", url: "https://www.callrail.com/blog/missed-calls-costing-your-business" },
        fix: "Vera answers at any hour, in your business name, and books the job.",
      },
      {
        stat: "87%",
        problem: "of customers say they must be able to reach a human when a company uses AI.",
        source: { label: "Gartner, 2026", url: "https://www.gartner.com/en/newsroom/press-releases/2026-08-04-gartner-survey-finds-87-percent-of-customers-say-companies-using-genai-for-customer-service-must-provide-access-to-a-human-agent0" },
        fix: "Vera hands emergencies, and anything she shouldn't answer, straight to you.",
      },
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
      "We run your Google Ads and Business Profile, and the calls your ads bring in get answered and logged.",
    includes: [
      "Local Services or Search ads, set up and run",
      "Business Profile kept fresh: photos, posts, review replies",
      "Ad calls answered by Vera and logged",
      "A monthly report in plain English: calls, leads, spend",
    ],
    planSlug: "grow",
    order: {
      label: "Monthly report",
      business: "Reyes Plumbing · March",
      lines: ["Ad spend: $1,840, paid to Google", "Calls from ads: 46", "Booked jobs: 19", "Cost per booked job: $97"],
      stamp: "Report",
      caption: "Example. The business and figures are made up.",
    },
    chips: [
      {
        stat: "$1,127",
        problem: "a month in wasted clicks on average, across 15,000 Google Ads accounts WordStream studied.",
        source: { label: "WordStream data, 2025, via PPC Land", url: "https://ppc.land/most-google-ads-accounts-waste-1-127-a-month-study-of-15k-accounts-finds/" },
        fix: "We cut what doesn't bring calls, and tie each call we can track back to the search that paid for it.",
      },
      {
        stat: "2.7×",
        problem: "more likely to be seen as reputable with a complete Business Profile, by Google's own count.",
        source: { label: "Google Business Profile Help", url: "https://support.google.com/business/answer/10515606" },
        fix: "We keep your profile complete: photos, posts, hours and review replies.",
      },
    ],
  },
  {
    slug: "crm",
    href: "/crm",
    nav: "Follow-up",
    name: "Lead follow-up",
    kicker: "Lead follow-up",
    headline: "Follow up while the lead is still interested.",
    accent: "Without living on your phone.",
    action: "See how follow-up works",
    order: {
      label: "Follow-up · 9:43 PM",
      business: "Reyes Plumbing",
      lines: ["“Thanks for your request. Still want Thursday?”", "Dana R. · website form", "Replied: yes", "Thu 10:00 AM"],
      stamp: "Booked",
      caption: "Example. The business and names are made up.",
    },
    summary:
      "Every call, form and ad lead lands in one list. Replies and reminders go out on a schedule you approve, and stop when they book, say no or opt out.",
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
    accent: "Fast on the phone in their hand.",
    action: "Step inside a site we built",
    summary:
      "Custom sites built around one idea that suits your business. Ember & Oak, our concept build for a coffee roaster, shows the standard.",
    includes: [
      "Up to five pages, designed for phones first",
      "One stand-out effect that suits your business",
      "Fast: we test every page before you see it",
      "You own the code and the domain",
    ],
    planSlug: "signature",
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
    nav: "Paperwork",
    name: "Inbox and paperwork",
    kicker: "Inbox and paperwork",
    headline: "Get your evenings back.",
    accent: "Let the inbox and the paperwork sort themselves.",
    action: "See a morning summary",
    order: {
      label: "Morning summary · 6:00 AM",
      business: "47 emails overnight",
      lines: ["Reply to Ana Ortiz: invoice #1193", "Approve Saturday's order ($612)", "Two new reviews to answer", "44 others filed, nothing urgent"],
      stamp: "3 to do",
      caption: "Example. A made-up inbox.",
    },
    summary:
      "One email each morning with what needs you and what can wait. Plus answers from your own files, with the page they came from.",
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

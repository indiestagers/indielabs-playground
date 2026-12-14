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
      "Texts back missed calls within a minute",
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
        stat: "69%",
        problem: "of missed business calls don't get a call back within 48 hours.",
        source: { label: "Quo, 2026 · 16.7M missed calls", url: "https://www.quo.com/blog/small-business-callback-statistics/" },
        fix: "Any call that slips through gets a text back within a minute.",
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
    name: "Google Ads + Profile",
    kicker: "Google Ads + Business Profile",
    headline: "You're paying for leads. Make sure they turn into jobs.",
    accent: "Every dollar accounted for.",
    action: "Watch a search become a call",
    summary:
      "We run your Google Ads and Business Profile, and the calls your ads bring in get answered and logged.",
    includes: [
      "Local Services or Search ads, set up and run",
      "Business Profile kept fresh: photos, posts, review replies",
      "Every ad call answered by Vera and logged",
      "A monthly report in plain English: calls, leads, spend",
    ],
    planSlug: "grow",
    chips: [
      {
        stat: "$1,127",
        problem: "a month in wasted clicks for the typical account, across 15,000 Google Ads accounts WordStream studied.",
        source: { label: "WordStream data, 2025, via PPC Land", url: "https://ppc.land/most-google-ads-accounts-waste-1-127-a-month-study-of-15k-accounts-finds/" },
        fix: "We cut what doesn't bring calls, and tie each call we can track back to the search that paid for it.",
      },
      {
        stat: "2.7×",
        problem: "more likely to be seen as reputable with a complete Business Profile, by Google's own count.",
        source: { label: "Google Business Profile Help", url: "https://support.google.com/business/answer/10515606" },
        fix: "We keep your profile complete: photos, posts, hours and review replies.",
      },
      {
        stat: "41%",
        problem: "of consumers now always read reviews for local businesses, up from 29% a year earlier.",
        source: { label: "BrightLocal, 2026", url: "https://www.brightlocal.com/research/local-consumer-review-survey/" },
        fix: "Vera asks for a review after every job, and we draft your replies.",
      },
    ],
  },
  {
    slug: "crm",
    href: "/crm",
    nav: "Follow-up",
    name: "Leads + follow-up",
    kicker: "Leads + follow-up",
    headline: "The first business to reply usually wins the job.",
    accent: "Reply first, without living on your phone.",
    action: "Watch leads chase themselves",
    summary:
      "Every call, form and ad lead lands in one list, and the texts and reminders go out on schedule until they book or say no.",
    includes: [
      "Calls, forms and ad leads in one list",
      "Follow-up texts and emails on a schedule you approve",
      "Estimate reminders and review requests after the job",
      "A morning list of who needs a personal call",
    ],
    chips: [
      {
        stat: "“Not nearly fast enough”",
        problem: "is how Harvard Business Review research described the way most companies answer new leads.",
        source: { label: "Harvard Business Review, 2011", url: "https://scholarsarchive.byu.edu/facpub/9711" },
        fix: "New leads get a reply in seconds, then follow-ups until they book or say no.",
      },
    ],
  },
  {
    slug: "websites",
    href: "/websites",
    nav: "Websites",
    name: "Websites",
    kicker: "Websites",
    headline: "Your website should book jobs, not just exist.",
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
    chips: [
      {
        stat: "97%",
        problem: "of consumers read online reviews for local businesses.",
        source: { label: "BrightLocal, 2026", url: "https://www.brightlocal.com/research/local-consumer-review-survey/" },
        fix: "So your site has to match the business they just read about, and load fast on a phone.",
      },
    ],
  },
  {
    slug: "automations",
    href: "/automations",
    nav: "Smaller jobs",
    name: "Smaller automations",
    kicker: "Smaller automations",
    headline: "The paperwork is eating your evenings.",
    accent: "Hand it over.",
    action: "Watch an inbox read itself",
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

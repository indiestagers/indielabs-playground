/**
 * Service-page body copy: the pain, how it works, and three honest FAQs.
 * Rules: no stat without a source, no prices, no promise about terms.
 */
export type ServiceDetail = {
  pain: string;
  steps: { t: string; d: string }[];
  faq: { q: string; a: string }[];
  /** Section titles, so each page reads as its own page. */
  titles: { how: string; get: string; faq: string };
};

export const DETAIL: Record<string, ServiceDetail> = {
  "ai-receptionist": {
    titles: { how: "How Vera works.", get: "What Vera does.", faq: "Questions about Vera." },
    pain: "If nobody picks up, the next name on Google gets the job.",
    steps: [
      { t: "We set her up in your name.", d: "Your services, your area, your booking rules." },
      { t: "She answers and books.", d: "You choose which calls are urgent and where they go." },
      { t: "You get a text.", d: "Who called, what they need and when you're booked." },
    ],
    faq: [
      { q: "Does she sound like a robot?", a: "She sounds like a calm person, and she tells callers she's an AI assistant. You hear her before you decide." },
      { q: "What about quotes?", a: "She only gives the prices you approve. Other quote requests come to you." },
      { q: "What if a caller wants a human?", a: "She takes a message or passes the call to a number you pick." },
    ],
  },
  ads: {
    titles: { how: "What we do each month.", get: "What you get each month.", faq: "Questions about ads." },
    pain: "Ad calls ring your phone first. If you can't get to one, Vera picks up.",
    steps: [
      { t: "Campaigns in your own account.", d: "Your card pays Google directly, so you see every invoice." },
      { t: "Paid calls get answered.", d: "Nothing you paid for lands in voicemail." },
      { t: "One page a month.", d: "Calls, bookings and what to cut." },
    ],
    faq: [
      { q: "Who do I pay for the ads?", a: "Google, on your own card, with no markup from us." },
      { q: "How fast will it work?", a: "Calls can start within days. A fair read on results takes a few weeks." },
      { q: "What budget do I need?", a: "It depends on your trade and town. We'll give you a number on the call." },
    ],
  },
  crm: {
    titles: { how: "What happens after a lead comes in.", get: "What you get.", faq: "Questions about texting customers." },
    pain: "A lead fills in your form at 9:41 PM. You reply at 8 AM. By then they've booked someone else.",
    steps: [
      { t: "A fast text back.", d: "Forms, missed calls and ad leads get a reply in minutes." },
      { t: "Estimates get a follow-up.", d: "Short and polite, on a schedule you approve." },
      { t: "Every job gets a review request.", d: "The same plain ask after every finished job." },
    ],
    faq: [
      { q: "Will customers hate automated texts?", a: "They're short, sent in your name, and stop the moment you step in or they opt out." },
      { q: "Does it replace my CRM?", a: "It can sit on top of it or replace it. Your list stays yours." },
    ],
  },
  websites: {
    titles: { how: "How we build it.", get: "What's in the build.", faq: "Questions about your site." },
    pain: "Your number, your services, your towns. Nothing to hunt for.",
    steps: [
      { t: "Built around the call.", d: "Tap to call at the top of every page." },
      { t: "Tested on real phones.", d: "A mid-range Android, not just a laptop." },
      { t: "Yours.", d: "The code and the domain are in your name." },
    ],
    faq: [
      { q: "How long does it take?", a: "You get a date in writing before you sign anything." },
      { q: "Can I update it myself?", a: "Yes, or we do it for you." },
      { q: "Will it rank on Google?", a: "We build it properly and link it to your Business Profile. Nobody can honestly promise the top spot." },
    ],
  },
  automations: {
    titles: { how: "How it fits your day.", get: "What you can hand over.", faq: "Questions about your data." },
    pain: "Inbox triage, quotes, chasing documents. None of it is the job, and all of it lands at 9 PM.",
    steps: [
      { t: "Pick what you need.", d: "A morning summary, answers from your files, tidy quotes." },
      { t: "It works in your tools.", d: "Email, calendar, files. Nothing new to learn." },
      { t: "You approve what customers see.", d: "Customer messages wait for your OK." },
    ],
    faq: [
      { q: "Where does my data go?", a: "It stays in the accounts you already use. You can switch our access off any time." },
      { q: "What if it makes a mistake?", a: "Customer messages start as drafts, and every answer shows its source." },
    ],
  },
};

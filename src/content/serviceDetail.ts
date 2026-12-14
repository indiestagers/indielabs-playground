/**
 * Service-page body copy: the pain, how it works, and three honest FAQs.
 * Rules: no stat here without a source (sourced numbers live on the stubs in
 * services.ts), no promise about terms beyond what Chief approved
 * (month to month, cancel any time). Everything else: "your agreement".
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
    pain: "After hours is when the emergencies come in, and most callers won't leave a message. They call the next name on Google.",
    steps: [
      { t: "We set Vera up in your name.", d: "Your services, your service area, your booking rules. She introduces herself as your AI assistant." },
      { t: "She answers and books.", d: "Name, address, the problem and a time from the slots you open. You choose whether bookings need your OK first, which calls count as urgent and where they go." },
      { t: "You get a text.", d: "Every call written up: who, what, when, booked or message taken. A text after each call, and a weekly summary." },
    ],
    faq: [
      { q: "Does she sound like a robot?", a: "She sounds like a calm person on the phone, and she tells callers she's an AI assistant. You hear her before you pay anything." },
      { q: "What about prices and quotes?", a: "Vera only gives the prices you approve. Other quote requests come to you, and she books the visit." },
      { q: "What if a caller wants a human?", a: "She can take a message and text it to you, or pass the call to a number you pick. We set the handoff rules with you, and they are written into your agreement." },
    ],
  },
  ads: {
    titles: { how: "What we do each month.", get: "What you get each month.", faq: "Questions about ad money." },
    pain: "Most agencies send you impressions and click-through rates. You can't deposit impressions. What matters is which searches turned into calls, and which calls turned into jobs.",
    steps: [
      { t: "We build the campaigns in your ad account.", d: "You own it. The ad budget goes on your own card, so you see every invoice from Google." },
      { t: "Paid calls get answered.", d: "Vera comes with the Grow plan, so the calls you paid for don't land in voicemail." },
      { t: "One page a month.", d: "Spend, calls, bookings and, where calls can be tracked, cost per booked job. When a campaign isn't paying, we say so and suggest what to cut." },
    ],
    faq: [
      { q: "What do I pay, and to whom?", a: "Two things, kept apart. Your ad budget goes on your own card, straight to Google, with no markup. Our fee is the Grow plan price below, which covers running the ads, your Business Profile, Vera and your website." },
      { q: "How fast will it work?", a: "Calls can start within days of launch. An honest cost per job needs a few weeks of data. We show you both." },
      { q: "What budget do I need?", a: "It depends on your trade and your city. The 15-minute call gives you a number before you commit to anything." },
    ],
  },
  crm: {
    titles: { how: "What happens after a lead comes in.", get: "What you get.", faq: "Questions about texting customers." },
    pain: "A lead fills in your form at 9:41 PM. You reply at 8 AM. In between, they booked whoever answered first.",
    steps: [
      { t: "A fast text back.", d: "Forms, missed calls and ad leads get an automatic reply in your business name, within minutes rather than the next morning." },
      { t: "Estimates get a follow-up.", d: "A short, polite follow-up on a schedule you approve. It stops when they book, say no or opt out." },
      { t: "Every customer gets a review request.", d: "The same plain request after every finished job, whatever they thought of it." },
    ],
    faq: [
      { q: "Will customers hate automated texts?", a: "Messages are short and sent in your name. We agree who gets them, when and how many, and they stop when you step in or the customer opts out." },
      { q: "Is follow-up part of the Answer plan?", a: "Answer already texts back missed calls, follows up on estimates and sends review requests. One list for every lead source, or a campaign to old leads, is quoted on its own." },
      { q: "Does it replace my current CRM?", a: "It can sit on top of what you have or replace it. Your customer list stays yours either way." },
      { q: "What about old leads?", a: "First we check who on your list can be texted and what permission you have. You approve the message before anything goes out, and anyone who replies stop is removed." },
    ],
  },
  websites: {
    titles: { how: "How we build it.", get: "What's in the build.", faq: "Questions about your site." },
    pain: "Most of your visitors are on a phone, often in a hurry. If the site is slow, cluttered or hides the call button, they tap the next result.",
    steps: [
      { t: "Built around the call.", d: "Tap to call at the top, services in plain words, your service area obvious." },
      { t: "Tested on real phones.", d: "A mid-range Android, not just a designer's laptop. We show you the speed score." },
      { t: "Yours.", d: "The website, its code and the domain are yours, in your name." },
    ],
    faq: [
      { q: "How long does it take?", a: "It depends on how ready your photos and words are. On the first call we give you a date, in writing, before you sign anything." },
      { q: "Can I update it myself?", a: "Yes, or we do it for you. Either way, you own it." },
      { q: "Will it rank on Google?", a: "We build the technical side properly and connect it to your Business Profile. Anyone guaranteeing the top spot is selling something." },
    ],
  },
  automations: {
    titles: { how: "How it fits your day.", get: "What you can hand over.", faq: "Questions about your data." },
    pain: "Inbox triage, review replies, quote formatting, chasing documents. None of it is the job you started the business to do, and all of it lands at 9 PM.",
    steps: [
      { t: "Pick what you need.", d: "A morning inbox summary, answers from your own documents, review replies, drafts for posts. Each one quoted before we start." },
      { t: "Wired into what you already use.", d: "Email, calendar, files. No new dashboard to learn." },
      { t: "You set the rules for anything a customer sees.", d: "Customer-facing drafts can wait for your approval. We agree on that with you before anything goes live." },
    ],
    faq: [
      { q: "Where does my data go?", a: "We work inside the accounts you already use, with access you can switch off yourself at any time. Nothing is copied to a new system unless you agree to it." },
      { q: "What if it makes a mistake?", a: "Anything a customer sees starts as a draft. Internal summaries show where each answer came from." },
    ],
  },
};

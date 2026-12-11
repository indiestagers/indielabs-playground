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
};

export const DETAIL: Record<string, ServiceDetail> = {
  "ai-receptionist": {
    pain: "You're on a roof, under a sink, or with a customer. The phone rings out, and plenty of callers never leave a message. After hours it's worse: that's when the emergencies come in.",
    steps: [
      { t: "We set Vera up in your name.", d: "Your services, your service area, your booking rules. She introduces herself as your AI assistant." },
      { t: "She answers and books.", d: "Name, address, the problem, a slot held. Urgent calls go straight to the number you choose." },
      { t: "You get the stub.", d: "Every call written up: who, what, when, booked or message taken. A summary waits for you each morning." },
    ],
    faq: [
      { q: "Does she sound like a robot?", a: "Talk to her in the studio below and judge. She sounds like a person having a normal conversation, and she still tells callers she's an AI assistant." },
      { q: "What about prices and quotes?", a: "She never invents numbers. She books the visit and leaves the quoting to you." },
      { q: "What if a caller wants a human?", a: "She takes a message and texts you right away, or forwards the call to a number you pick. The exact handoff rules are set out in your agreement." },
    ],
  },
  ads: {
    pain: "Most agencies send you impressions and click-through rates. You can't deposit impressions. What matters is which searches turned into calls, and which calls turned into jobs.",
    steps: [
      { t: "We build the campaigns in your ad account.", d: "You own it. The ad budget goes on your own card, so you see every invoice from Google." },
      { t: "Paid calls get answered.", d: "Pair it with Vera and text-back so the clicks you paid for don't land in voicemail." },
      { t: "One page a month.", d: "Spend, calls, bookings and cost per booked job. If a campaign doesn't pay, we cut it and show you why." },
    ],
    faq: [
      { q: "Do you mark up ad spend?", a: "No. You pay Google directly. Our fee is separate and quoted up front." },
      { q: "How fast will it work?", a: "Calls can start within days of launch. An honest cost per job needs a few weeks of data. We show you both." },
      { q: "What budget do I need?", a: "It depends on your trade and your city. The 20-minute call gives you a number before you commit to anything." },
    ],
  },
  crm: {
    pain: "A lead fills in your form at 9:41 PM. You reply at 8 AM. In between, they booked whoever answered first.",
    steps: [
      { t: "A fast text back.", d: "Every form, missed call and ad lead gets a reply in your business name, usually within a minute." },
      { t: "Quotes get chased.", d: "A short, polite follow-up on a schedule you approve, until they book or say no." },
      { t: "Reviews get asked for.", d: "After the job, happy customers get a request while they still remember your name." },
    ],
    faq: [
      { q: "Will customers hate automated texts?", a: "They hate silence more. Messages are short, sent in your name, and stop the moment you or your team step in." },
      { q: "Does it replace my current CRM?", a: "It can sit on top of what you have or replace it. Your customer list stays yours either way." },
      { q: "What about old leads?", a: "We can send one round to your past list. You approve the message first." },
    ],
  },
  websites: {
    pain: "Most of your visitors are on a phone, often in a hurry. If the site is slow, cluttered or hides the call button, they tap the next result.",
    steps: [
      { t: "Built around the call.", d: "Tap to call at the top, services in plain words, your service area obvious." },
      { t: "Tested on real phones.", d: "A mid-range Android, not just a designer's laptop. We show you the speed score." },
      { t: "Yours.", d: "Domain, site and content in your name from day one." },
    ],
    faq: [
      { q: "How long does it take?", a: "It depends on how ready your photos and words are. You get a date on the first call, before anything is signed." },
      { q: "Can I update it myself?", a: "Yes, or we do it for you. Either way, you own it." },
      { q: "Will it rank on Google?", a: "We build the technical side properly and connect it to your Business Profile. Anyone guaranteeing the top spot is selling something." },
    ],
  },
  automations: {
    pain: "Inbox triage, review replies, quote formatting, chasing documents. None of it is the job you started the business to do, and all of it lands at 9 PM.",
    steps: [
      { t: "Pick what you need.", d: "A morning inbox summary, answers from your own documents, review replies, drafts for posts. Each one quoted before we start." },
      { t: "Wired into what you already use.", d: "Email, calendar, files. No new dashboard to learn." },
      { t: "You approve anything a customer sees.", d: "Drafts wait for your tap. Nothing goes to a customer without your rules." },
    ],
    faq: [
      { q: "Is my data safe?", a: "Your documents stay in your accounts, and the access we set up is yours to revoke at any time." },
      { q: "What does it cost?", a: "Each automation is quoted before we start. No hourly meter." },
      { q: "What if it makes a mistake?", a: "Anything a customer sees starts as a draft. Internal summaries show where each answer came from." },
    ],
  },
};

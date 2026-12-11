import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { Reveal } from "@/components/Reveal";
import { VoicePill } from "@/components/VoicePill";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Voice agents, Q&A over your own data, email summarisers, and content workflows — built for businesses without a tech team.",
};

const SERVICES = [
  {
    n: "01",
    title: "Voice agents",
    lead: "The phone gets answered. Always.",
    body: "A custom agent that picks up, qualifies the caller, answers the questions it should, books into your calendar, and hands the rest to a human. Optionally in a clone of your own voice.",
    href: "/voice-agents",
    cta: "Talk to one now",
  },
  {
    n: "02",
    title: "Q&A over your data",
    lead: "Ask your business a question.",
    body: "Point it at your database, your listings, your policy docs, your spreadsheets. Staff and customers ask in plain English and get an answer with the source attached — not a hallucination.",
    href: "/contact",
    cta: "Scope a build",
  },
  {
    n: "03",
    title: "Email summarisers",
    lead: "The inbox reads itself.",
    body: "Every morning, one digest: what actually needs you, what's waiting on someone else, and what's already handled. Threads collapse into decisions instead of scrolling.",
    href: "/contact",
    cta: "Scope a build",
  },
  {
    n: "04",
    title: "Content workflows",
    lead: "Publish without a content hire.",
    body: "Draft, repurpose across channels, and schedule — running on your voice and your offers, with a human approval gate before anything goes out.",
    href: "/contact",
    cta: "Scope a build",
  },
];

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <VoicePill />

      <main className="pt-10 pb-24 md:pt-20">
        <div className="mx-auto max-w-5xl px-6 md:px-10">
          <Reveal>
            <p className="eyebrow mb-6">Services</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="max-w-3xl font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.045em] text-ink-100 md:text-7xl">
              Four things.
              <br />
              <span className="accent-line font-normal text-signal-500">
                All of them pay for themselves.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-lg text-ink-400">
              We don&apos;t sell AI strategy decks. Each of these is a working
              system you can point at a real cost in your business.
            </p>
          </Reveal>

          <div className="mt-20 space-y-px">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <article className="border-t border-ink-800 py-12 md:grid md:grid-cols-[4rem_1fr] md:gap-10">
                  <p className="eyebrow mb-4 md:mb-0 md:pt-2">{s.n}</p>
                  <div>
                    <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-ink-100 md:text-5xl">
                      {s.title}
                    </h2>
                    <p className="accent-line mt-3 text-xl text-signal-500 md:text-2xl">
                      {s.lead}
                    </p>
                    <p className="mt-5 max-w-xl text-ink-400">{s.body}</p>
                    <Link href={s.href} className="pill pill-ghost mt-7">
                      {s.cta} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-24 border-t border-ink-800 pt-16 text-center">
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.04em] text-ink-100 md:text-5xl">
                Not sure which one?
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm text-ink-400">
                Tell us where the time goes. We&apos;ll tell you honestly
                whether AI is the answer — sometimes it isn&apos;t.
              </p>
              <Link href="/contact" className="pill pill-solid mt-8">
                Book a call
              </Link>
            </div>
          </Reveal>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}

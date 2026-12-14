import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ExampleCall } from "@/components/ExampleCall";
import { ProofSlot } from "@/components/ProofSlot";
import { WorkOrder } from "@/components/WorkOrder";
import { Reveal } from "@/components/Reveal";
import {
  HOME_ABOUT,
  HOME_CLOSING,
  HOME_FAQ,
  HOME_HERO,
  HOME_PRICES,
  HOME_PROBLEMS,
  HOME_SERVICES,
  HOME_STEPS,
  HOME_STAT,
  ORDER,
} from "@/content/homePage";
import { PLANS, formatUSD, type Plan } from "@/content/plans";
import { withBase } from "@/lib/withBase";

/** The one sourced number on the home page (CallRail, linked). */
const MISSED = HOME_STAT;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const BOOK = "Book a 15-minute call";

/**
 * Home, kept simple on purpose: seven short blocks, one idea each, for an
 * owner reading on a phone. What we do, what it costs, how to start. Every
 * detail lives on the service pages. One scroll moment (ExampleCall); the
 * rest is plain sections with short reveals. The hero text is server-rendered
 * and visible on first paint (it is the LCP element).
 */
export default function Home() {
  return (
    <>
      <SmoothScroll />
      <main id="main" className="hp">
        {/* 1 ---- Hero ------------------------------------------------ */}
        <section className="hp-hero">
          <div className="page grid w-full gap-10 px-5 md:px-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-20">
            <div>
              <div className="hp-intro">
                <p className="hp-intro-tag">{HOME_HERO.intro.tagline}</p>
                <p className="hp-intro-line">{HOME_HERO.intro.line}</p>
              </div>
              <h1 className="h-display hp-title max-w-[18ch] text-[clamp(2.25rem,5vw,5rem)]">
                {HOME_HERO.title}
                <span className="hp-soft hp-soft-sm block">{HOME_HERO.accent}</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg text-ink-100 md:text-xl lg:text-[1.375rem] lg:leading-relaxed">{HOME_HERO.sub}</p>
              <p className="mt-4 text-ink-200 lg:text-xl">{HOME_HERO.price}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/contact" className="pill pill-solid">
                  {BOOK}
                </Link>
                <Link href="#example" className="pill pill-ghost">
                  See an example call
                </Link>
              </div>
              <p className="mt-8 hidden text-ink-200 lg:block lg:text-lg">{HOME_HERO.locality}</p>
              <p className="mt-2 text-[0.9375rem] text-ink-300 lg:text-base">{HOME_HERO.disclosure}</p>
            </div>
            <figure className="hp-hero-order">
              <WorkOrder
                business={ORDER.business}
                label={ORDER.label}
                lines={ORDER.lines}
                stamp={ORDER.stamp}
                tilt={-1.5}
                className="hp-wo"
              />
              <figcaption className="hp-hero-order-cap">{ORDER.caption}</figcaption>
            </figure>
          </div>
        </section>

        {/* 2 ---- The problem ----------------------------------------- */}
        <section aria-labelledby="problem-title" className="border-t border-ink-800">
          <div className="page px-5 py-24 md:px-10 md:py-36">
            <h2 id="problem-title" className="sr-only">
              {HOME_PROBLEMS.eyebrow}
            </h2>
            <ul className="hp-problems hp-problems-sm">
              {HOME_PROBLEMS.lines.map((l, i) => (
                <li key={l}>
                  <Reveal delay={0.05 * i}>
                    <span className="h-display">{l}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal>
              <p className="mt-12 max-w-2xl text-lg text-ink-100 lg:text-xl">
                On average, {MISSED.stat} {MISSED.problem}{" "}
                {HOME_PROBLEMS.after}
              </p>
              <p className="mt-2 text-sm text-ink-300">
                Source:{" "}
                <a href={MISSED.source.url} className="underline decoration-ink-600 underline-offset-4 hover:text-ink-200" rel="noopener noreferrer" target="_blank">
                  {MISSED.source.label}
                </a>
              </p>
            </Reveal>
          </div>
        </section>

        {/* 3 ---- The one scroll moment ------------------------------- */}
        <ProofSlot />

        <ExampleCall />

        {/* 4 ---- What we do ------------------------------------------ */}
        <section id="services" aria-labelledby="services-title" className="border-t border-ink-800">
          <div className="page px-5 py-24 md:px-10 md:py-36">
            <Reveal>
              <h2 id="services-title" className="h-display max-w-4xl text-4xl md:text-6xl">
                {HOME_SERVICES.title}
                <span className="hp-soft block">
                  {HOME_SERVICES.accent}
                </span>
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
              <Reveal>
                <Link href={HOME_SERVICES.items[0].href} className="hp-card hp-card-main">
                  <span className="hp-card-title">{HOME_SERVICES.items[0].title}</span>
                  <span className="hp-card-line">{HOME_SERVICES.items[0].line}</span>
                  <span className="hp-card-more">
                    See how it works <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </Reveal>
              <ul className="hp-more">
                {HOME_SERVICES.items.slice(1).map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="hp-more-link">
                      <span className="hp-more-title">{s.title}</span>
                      <span className="hp-more-line">{s.line}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 5 ---- How it starts --------------------------------------- */}
        <section aria-labelledby="steps-title" className="border-t border-ink-800">
          <div className="page px-5 py-20 md:px-10 md:py-24">
            <Reveal>
              <h2 id="steps-title" className="h-display max-w-4xl text-4xl md:text-6xl">
                {HOME_STEPS.title}
              </h2>
            </Reveal>
            <ol className="hp-steps mt-12">
              {HOME_STEPS.steps.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={0.05 * i}>
                    <span className="hp-step-n">{i + 1}</span>
                    <p className="hp-step-title">{s.title}</p>
                    <p className="mt-2 text-ink-200 lg:text-lg">{s.line}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
            <Reveal>
              <Link href="/contact" className="pill pill-solid mt-12 inline-flex">
                {BOOK}
              </Link>
            </Reveal>
          </div>
        </section>

        {/* 6 ---- Prices ---------------------------------------------- */}
        <HomePrices />

        {/* 7 ---- Who we are, questions, last button ------------------ */}
        <section aria-labelledby="about-title" className="border-t border-ink-800">
          <div className="page grid gap-14 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-[1fr_1.2fr]">
            <Reveal>
              <h2 id="about-title" className="h-display text-4xl md:text-5xl">
                {HOME_ABOUT.title}
              </h2>
              <p className="mt-6 max-w-md text-lg text-ink-200 lg:text-xl">{HOME_ABOUT.body}</p>
              {HOME_ABOUT.founder ? (
                <div className="mt-8 flex items-center gap-4">
                  <Image
                    src={withBase(HOME_ABOUT.founder.photo)}
                    alt=""
                    width={56}
                    height={56}
                    className="rounded-full object-cover"
                  />
                  <p>
                    <span className="block text-ink-100">{HOME_ABOUT.founder.name}</span>
                    <span className="text-sm text-ink-400">{HOME_ABOUT.founder.role}</span>
                  </p>
                </div>
              ) : null}
            </Reveal>
            <div className="hp-faq">
              {HOME_FAQ.map((f) => (
                <div key={f.q} className="hp-qa">
                  <h3>{f.q}</h3>
                  <p>{fill(f.a)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="closing-title" className="border-t border-ink-800">
          <div className="page px-5 py-20 text-center md:px-10 md:py-28">
            <h2
              id="closing-title"
              className="h-display mx-auto max-w-4xl text-[clamp(2.25rem,6vw,4.5rem)]"
            >
              {HOME_CLOSING.title}
            </h2>
            <Link href="/contact" className="pill pill-solid mt-10 inline-flex">
              {BOOK}
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

/** Prices come from plans.ts; copy uses {slug} for the one-time price. */
const ONCE: Record<string, string> = Object.fromEntries(
  PLANS.map((p) => [p.slug, formatUSD(p.price.handover.once)]),
);
const fill = (t: string) => t.replace(/\{(\w+)\}/g, (_, k: string) => ONCE[k] ?? "");

function HomePrices() {
  const site = PLANS.find((p) => p.slug === "signature");
  const monthly = PLANS.filter((p) => p.slug !== "signature");
  const websiteLine = site
    ? HOME_PRICES.website
        .replace("{build}", formatUSD(site.price.managed.once))
        .replace("{care}", formatUSD(site.price.managed.monthly ?? 0))
    : null;
  return (
    <section id="plans" aria-labelledby="plans-title" className="border-t border-ink-800">
      <div className="page px-5 py-24 md:px-10 md:py-36">
        <Reveal>
          <h2 id="plans-title" className="h-display text-4xl md:text-6xl">
            {HOME_PRICES.title}
            <span className="hp-soft block">{HOME_PRICES.start}</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {monthly.map((plan, i) => (
            <Reveal key={plan.slug} delay={0.05 * i}>
              <HomePlan plan={plan} />
            </Reveal>
          ))}
        </div>
        <p className="hp-terms mt-6">{HOME_PRICES.terms}</p>
        {websiteLine ? (
          <p className="mt-8 text-lg text-ink-100 lg:text-xl">
            {websiteLine}{" "}
            <Link href="/websites" className="underline decoration-ink-600 underline-offset-4 hover:decoration-ink-200">
              See websites
            </Link>
          </p>
        ) : null}
      </div>
    </section>
  );
}

function HomePlan({ plan }: { plan: Plan }) {
  const p = plan.price.managed;
  const site = plan.slug === "signature";
  return (
    <article className="plan-card h-full">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink-100">
          {site ? "Website" : plan.name}
        </h3>
        {plan.slug === "answer" ? <span className="hp-badge">Start here</span> : null}
      </div>
      <p className="mt-2 text-ink-200 lg:text-lg">{HOME_PRICES.why[plan.slug] ?? plan.line}</p>
      <div className="mt-6">
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="plan-amount">{formatUSD(site ? p.once : (p.monthly ?? 0))}</span>
          <span className="text-ink-300">{site ? "to build" : "a month"}</span>
        </p>
        <p className="mt-1 text-base text-ink-200 lg:text-lg">
          {site
            ? `then ${formatUSD(p.monthly ?? 0)} a month for care`
            : `plus ${formatUSD(p.once)} to set up`}
        </p>
        {!site && p.note ? <p className="mt-2 text-base text-ink-200 lg:text-lg">{p.note}</p> : null}
      </div>
      <ul className="hp-plan-list mt-6 space-y-3 pt-6 text-ink-100 lg:text-lg">
        {plan.includes.managed.map((item) => (
          <li key={item} className="plan-include">
            {item}
          </li>
        ))}
      </ul>
      <Link
        href={`/contact?plan=${plan.slug}`}
        className="pill pill-ghost mt-8 self-start"
        aria-label={`Book a call about ${site ? "a website" : plan.name}`}
      >
        Book a call <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

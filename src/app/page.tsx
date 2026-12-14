import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SmoothScroll } from "@/components/SmoothScroll";
import { HeroClip } from "@/components/HeroClip";
import { ExampleCall } from "@/components/ExampleCall";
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
} from "@/content/homePage";
import { PLANS, PRICES_ARE_PROPOSALS, formatUSD, type Plan } from "@/content/plans";
import { withBase } from "@/lib/withBase";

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
      <main id="main">
        {/* 1 ---- Hero ------------------------------------------------ */}
        <section className="home-hero relative isolate flex min-h-[100svh] items-end overflow-hidden">
          <Image
            src={withBase("/office/night-1280.jpg")}
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-clip -z-10 object-cover opacity-55"
          />
          <HeroClip />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/75 to-ink-950/20"
          />
          <div className="page w-full px-5 pt-[calc(var(--header-h)+4rem)] pb-12 md:px-10 md:pb-20">
            <p className="eyebrow mb-6">{HOME_HERO.eyebrow}</p>
            <h1 className="h-display hp-title max-w-[17ch] text-[clamp(2.35rem,6vw,5.75rem)]">
              {HOME_HERO.title}
              <span className="block accent-line font-normal text-signal-500">
                {HOME_HERO.accent}
              </span>
            </h1>
            <div className="mt-8 flex flex-col gap-7 md:mt-10 md:flex-row md:items-end md:justify-between">
              <div className="max-w-lg">
                <p className="text-lg text-ink-200">{HOME_HERO.sub}</p>
                <p className="mt-3 text-ink-300">{HOME_HERO.price}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="pill pill-solid">
                  {BOOK}
                </Link>
                <Link href="#example" className="pill pill-ghost">
                  See an example call
                </Link>
              </div>
            </div>
            <p className="mt-6 font-mono text-xs tracking-[0.08em] text-ink-400 uppercase">
              {HOME_HERO.disclosure}
            </p>
          </div>
        </section>

        {/* 2 ---- The problem ----------------------------------------- */}
        <section aria-labelledby="problem-title" className="border-t border-ink-800">
          <div className="page px-5 py-20 md:px-10 md:py-28">
            <h2 id="problem-title" className="eyebrow mb-8">
              {HOME_PROBLEMS.eyebrow}
            </h2>
            <ul className="hp-problems">
              {HOME_PROBLEMS.lines.map((l, i) => (
                <li key={l}>
                  <Reveal delay={0.05 * i}>
                    <span className="h-display">{l}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal>
              <p className="mt-10 max-w-xl text-lg text-ink-300">{HOME_PROBLEMS.after}</p>
            </Reveal>
          </div>
        </section>

        {/* 3 ---- The one scroll moment ------------------------------- */}
        <ExampleCall />

        {/* 4 ---- What we do ------------------------------------------ */}
        <section id="services" aria-labelledby="services-title" className="border-t border-ink-800">
          <div className="page px-5 py-20 md:px-10 md:py-28">
            <Reveal>
              <p className="eyebrow mb-6">{HOME_SERVICES.eyebrow}</p>
              <h2 id="services-title" className="h-display max-w-4xl text-4xl md:text-6xl">
                {HOME_SERVICES.title}
                <span className="block accent-line font-normal text-signal-500">
                  {HOME_SERVICES.accent}
                </span>
              </h2>
            </Reveal>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HOME_SERVICES.items.map((s, i) => (
                <li key={s.href}>
                  <Reveal delay={0.05 * i}>
                    <Link href={s.href} className="hp-card">
                      <span className="hp-card-n">0{i + 1}</span>
                      <span className="hp-card-title">{s.title}</span>
                      <span className="hp-card-line">{s.line}</span>
                      <span className="hp-card-more">
                        See how it works <span aria-hidden="true">→</span>
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5 ---- How it starts --------------------------------------- */}
        <section aria-labelledby="steps-title" className="border-t border-ink-800">
          <div className="page px-5 py-20 md:px-10 md:py-28">
            <Reveal>
              <p className="eyebrow mb-6">{HOME_STEPS.eyebrow}</p>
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
                    <p className="mt-2 text-ink-300">{s.line}</p>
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
          <div className="page grid gap-14 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[1fr_1.2fr]">
            <Reveal>
              <p className="eyebrow mb-6">{HOME_ABOUT.eyebrow}</p>
              <h2 id="about-title" className="h-display text-4xl md:text-5xl">
                {HOME_ABOUT.title}
              </h2>
              <p className="mt-6 max-w-md text-lg text-ink-300">{HOME_ABOUT.body}</p>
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
            <div className="faq">
              {HOME_FAQ.map((f) => (
                <details key={f.q} className="faq-item">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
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
              <span className="block accent-line font-normal text-signal-500">
                {HOME_CLOSING.accent}
              </span>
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

function HomePrices() {
  const once: Record<string, string> = Object.fromEntries(
    PLANS.map((p) => [p.slug, formatUSD(p.price.handover.once)]),
  );
  const payOnce = HOME_PRICES.payOnce.replace(/\{(\w+)\}/g, (_, k: string) => once[k] ?? "");
  return (
    <section id="plans" aria-labelledby="plans-title" className="border-t border-ink-800">
      <div className="page px-5 py-20 md:px-10 md:py-28">
        <Reveal>
          <p className="eyebrow mb-6">{HOME_PRICES.eyebrow}</p>
          <h2 id="plans-title" className="h-display text-4xl md:text-6xl">
            {HOME_PRICES.title}
            <span className="block accent-line font-normal text-signal-500">
              {HOME_PRICES.accent}
            </span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.slug} delay={0.05 * i}>
              <HomePlan plan={plan} />
            </Reveal>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-ink-300">{payOnce}</p>
        {PRICES_ARE_PROPOSALS ? (
          <p className="mt-3 text-sm text-ink-400">Prices may change before you sign.</p>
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
      <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink-100">
        {site ? "Website" : plan.name}
      </h3>
      <div className="mt-6">
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="plan-amount">{formatUSD(site ? p.once : (p.monthly ?? 0))}</span>
          <span className="text-ink-400">{site ? "to build" : "a month"}</span>
        </p>
        <p className="mt-1 text-sm text-ink-400">
          {site
            ? `then ${formatUSD(p.monthly ?? 0)} a month for care`
            : `plus ${formatUSD(p.once)} to set up`}
        </p>
      </div>
      <ul className="plan-tear mt-6 space-y-2.5 pt-6 text-sm text-ink-300">
        {plan.home.map((item) => (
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SmoothScroll } from "@/components/SmoothScroll";
import { NightShift } from "@/components/NightShift";
import { PlansSection } from "@/components/PlansSection";
import { Reveal } from "@/components/Reveal";
import { SERVICES } from "@/content/services";
import { ABOUT, HERO } from "@/content/home";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * Home: who we are, the night shift (every service at work after closing),
 * the service index, then plans. The hero text is server-rendered and fully
 * visible on first paint; it is the LCP element, so nothing gates it.
 */
export default function Home() {
  return (
    <>
      <SmoothScroll />
      <main id="main">
        {/* ---- Hero ------------------------------------------------ */}
        <section className="home-hero relative isolate flex min-h-[100svh] items-end overflow-hidden">
          <Image
            src="/vera/hero-3d.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-clip -z-10 object-cover opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/75 to-ink-950/20"
          />
          <div className="page px-5 pt-[calc(var(--header-h)+4rem)] pb-14 md:px-10 md:pb-20">
            <p className="eyebrow mb-6">{HERO.eyebrow}</p>
            <h1 className="h-display max-w-6xl text-[clamp(3rem,9.5vw,9.5rem)]">
              {HERO.title}
              <span className="block accent-line font-normal text-signal-500">
                {HERO.accent}
              </span>
            </h1>
            <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <p className="max-w-lg text-lg text-ink-300">{HERO.sub}</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/ai-receptionist#studio" className="pill pill-solid">
                  Talk to Vera now
                </Link>
                <Link href="#plans" className="pill pill-ghost">
                  See plans
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ---- Signature: the night shift ------------------------- */}
        <NightShift />

        {/* ---- About ---------------------------------------------- */}
        <section aria-labelledby="about-title" className="border-t border-ink-800">
          <div className="page grid gap-14 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-[1.1fr_1fr]">
            <Reveal>
              <p className="eyebrow mb-6">{ABOUT.eyebrow}</p>
              <h2 id="about-title" className="h-display text-4xl md:text-6xl">
                {ABOUT.title}
              </h2>
            </Reveal>
            <div>
              {ABOUT.body.map((p, i) => (
                <Reveal key={i} delay={0.06 * i}>
                  <p className="mb-6 text-lg text-ink-300">{p}</p>
                </Reveal>
              ))}
              <dl className="mt-10 grid gap-px overflow-hidden rounded-md border border-ink-800 bg-ink-800">
                {ABOUT.principles.map((pr) => (
                  <div key={pr.k} className="bg-ink-950 p-6">
                    <dt className="eyebrow text-signal-500">{pr.k}</dt>
                    <dd className="mt-2 text-ink-200">{pr.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ---- Services index ------------------------------------ */}
        <section id="services" aria-labelledby="services-title" className="border-t border-ink-800">
          <div className="page px-5 py-24 md:px-10 md:py-36">
            <p className="eyebrow mb-6">What we build</p>
            <h2 id="services-title" className="h-display max-w-4xl text-4xl md:text-6xl">
              Five things.
              <span className="accent-line font-normal text-signal-500">
                {" "}
                Each one pays for itself or we say so.
              </span>
            </h2>
            <ul className="mt-14 border-t border-ink-800">
              {SERVICES.map((s, i) => (
                <li key={s.slug} className="border-b border-ink-800">
                  <Link href={s.href} className="service-row group">
                    <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
                    <span className="service-row-name">{s.name}</span>
                    <span className="service-row-summary">{s.summary}</span>
                    <span aria-hidden="true" className="service-row-arrow">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PlansSection />

        {/* ---- Closing --------------------------------------------- */}
        <section className="border-t border-ink-800">
          <div className="page px-5 py-28 text-center md:px-10 md:py-40">
            <p className="eyebrow mb-8">Before you decide anything</p>
            <h2 className="h-display mx-auto max-w-4xl text-5xl md:text-8xl">
              Call her.
              <span className="block accent-line font-normal text-signal-500">
                She&apos;s up anyway.
              </span>
            </h2>
            <div className="mt-12 flex flex-wrap justify-center gap-3">
              <Link href="/ai-receptionist#studio" className="pill pill-solid">
                Talk to Vera in your browser
              </Link>
              <Link href="/contact" className="pill pill-ghost">
                Book a 20-minute call
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

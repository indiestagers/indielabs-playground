import type { Metadata } from "next";
import Link from "next/link";
import { CardClip } from "@/components/CardClip";
import { ParticleHero } from "@/components/ParticleHero";
import { Reveal } from "@/components/Reveal";
import { LANDING } from "@/content/homePage";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * The landing page: a full-screen particle word per service (each one links
 * to its page), then who we are, one short block per service, three steps and
 * the book-a-call ending. Detail lives on the service pages.
 */
export default function Home() {
  return (
    <main id="main" className="lp">
      <ParticleHero />

      <section aria-labelledby="services-title" id="services" className="sec-rule">
        <div className="page px-5 py-20 md:px-10 md:py-28">
          <p className="max-w-3xl text-xl text-ink-100 md:text-2xl md:leading-snug">{LANDING.about}</p>
          <h2 id="services-title" className="sr-only">
            What we do
          </h2>
          <ul className="lp-services mt-14">
            {LANDING.services.map((s, i) => (
              <li key={s.href}>
                <Reveal delay={0.04 * i}>
                  <Link href={s.href} className="lp-svc">
                    {i === 0 ? <CardClip /> : null}
                    <span className="lp-svc-n" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <span className="lp-svc-t">{s.title}</span>
                    <span className="lp-svc-l">{s.line}</span>
                    <span className="lp-svc-more">
                      See how it works <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="sec-rule">
        <div className="page px-5 py-20 md:px-10 md:py-28">
          <h2 id="steps-title" className="h-display text-4xl md:text-6xl">
            How it starts.
          </h2>
          <ol className="hp-steps mt-12">
            {LANDING.steps.map((s, i) => (
              <li key={s.title}>
                <span className="hp-step-n">{i + 1}</span>
                <p className="hp-step-title">{s.title}</p>
                <p className="mt-2 text-ink-200 lg:text-lg">{s.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="closing-title" className="sec-rule" data-fab-avoid="">
        <div className="page px-5 py-20 text-center md:px-10 md:py-28">
          <h2 id="closing-title" className="h-display mx-auto max-w-4xl text-[clamp(2.25rem,6vw,4.5rem)]">
            {LANDING.closing}
          </h2>
          <Link href="/contact" className="pill pill-book mt-10">
            Book a 15-minute call
          </Link>
        </div>
      </section>
    </main>
  );
}

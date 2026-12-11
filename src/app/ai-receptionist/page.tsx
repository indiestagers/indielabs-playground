import type { Metadata } from "next";
import Link from "next/link";
import { VoiceStudio } from "@/components/VoiceStudio";
import { SinglePlan } from "@/components/PlansSection";
import { ReceptionHero } from "@/components/ReceptionHero";
import { SmoothScroll } from "@/components/SmoothScroll";
import { NoteToCards } from "@/components/NoteToCards";
import { NightSpine } from "@/components/NightSpine";
import { VoicePill } from "@/components/VoicePill";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "AI receptionist",
  description:
    "Vera answers every call 24/7, books the job and texts you the details. Talk to her live in your browser.",
  alternates: { canonical: "/ai-receptionist" },
};

/**
 * AI receptionist (was the home page). Voice agents get the hero and the first section because they are the
 * revenue line; everything else is a supporting grid. Resist the urge to give
 * the other services equal weight — the page should mirror the P&L.
 */


const PROOF = [
  { stat: "24/7", label: "Never a missed call" },
  { stat: "<1s", label: "Answer latency" },
  { stat: "5×", label: "Cheaper than a receptionist" },
];

export default function AiReceptionistPage() {
  return (
    <>
      {/* hasAudio flips to true once the ElevenLabs VO is muxed into the
          clips — until then the renders are silent (Veo Lite has no audio
          track) and the sound toggle would be a broken promise. */}
      <ReceptionHero
        callClipSrc="/vera/call-3d.mp4"
        toCameraClipSrc="/vera/to-camera-3d.mp4"
        posterSrc="/vera/poster-3d.jpg"
        hasAudio={false}
      />
      <SmoothScroll />
      <NightSpine />
      <VoicePill waitForHero />

      <main id="main" className="relative z-10">
        {/* ---- The note she wrote, becoming the work ---------------- */}
        <NoteToCards />

        {/* ---- The pitch ------------------------------------------- */}
        <section className="border-t border-ink-800 px-6 py-24 md:px-10 md:py-36">
          <div className="mx-auto max-w-5xl">
            <Reveal>
              <p className="eyebrow mb-8">What we actually do</p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="font-display text-3xl leading-[1.15] font-semibold tracking-[-0.03em] text-ink-100 md:text-5xl">
                Most businesses don&apos;t need an AI strategy.
                <span className="text-ink-500">
                  {" "}
                  They need the phone answered at 7pm on a Sunday.
                </span>
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="accent-line mt-8 text-xl text-signal-500 md:text-3xl">
                So we build the boring, profitable part.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ---- Proof ------------------------------------------------ */}
        <section className="border-t border-ink-800 px-6 py-16 md:px-10">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 sm:grid-cols-3">
            {PROOF.map((p, i) => (
              <Reveal key={p.label} delay={i * 0.08}>
                <div>
                  <p className="font-display text-4xl font-extrabold tracking-[-0.04em] text-signal-500 md:text-6xl">
                    {p.stat}
                  </p>
                  <p className="mt-2 text-sm text-ink-400">{p.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---- CTA -------------------------------------------------- */}
        <section className="border-t border-ink-800 px-6 py-28 md:px-10 md:py-40">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <p className="eyebrow mb-8">Try it before you buy it</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] text-ink-100 md:text-7xl">
                Talk to one.
                <br />
                <span className="accent-line font-normal text-signal-500">
                  Right now.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mx-auto mt-6 max-w-md text-sm text-ink-400">
                No form, no sales call. Pick a business type and have a real
                conversation in your browser.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <Link href="#studio" className="pill pill-solid">
                  Open the voice studio
                </Link>
                <Link href="/contact" className="pill pill-ghost">
                  Book a call instead
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---- Voice studio --------------------------------------- */}
        <section id="studio" aria-labelledby="studio-title" className="border-t border-ink-800 pt-24 pb-28 md:pt-32">
          <div className="mx-auto mb-16 max-w-5xl px-6 md:mb-20 md:px-10">
            <p className="eyebrow mb-6">Voice studio</p>
            <h2 id="studio-title" className="max-w-3xl font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.045em] text-ink-100 md:text-7xl">
              Pick a business.
              <br />
              <span className="accent-line font-normal text-signal-500">
                Then just talk.
              </span>
            </h2>
            <p className="mt-6 max-w-lg text-ink-400">
              These are the same agents we ship to clients. The only difference
              is yours knows your business. Nothing to install, nothing to sign
              up for.
            </p>
          </div>
          <VoiceStudio />
        </section>

        <div id="plan">
          <SinglePlan slug="answer" />
        </div>
      </main>
    </>
  );
}

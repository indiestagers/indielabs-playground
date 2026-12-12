import type { Metadata } from "next";
import Link from "next/link";
import { VoiceStudio } from "@/components/VoiceStudio";
import { SinglePlan } from "@/components/PlansSection";
import { ProblemSection } from "@/components/ProblemChip";
import { serviceBySlug } from "@/content/services";
import { ReceptionHero } from "@/components/ReceptionHero";
import { VERA } from "@/lib/veraMedia";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CallStory } from "@/components/CallStory";
import { PainAndSteps, ServiceFaq } from "@/components/ServiceDetail";
import { NightSpine } from "@/components/NightSpine";
import { LazyVoicePill } from "@/components/LazyVoicePill";
import { Reveal } from "@/components/Reveal";
import { CALLS_ON, DEMO_SOON_NOTE } from "@/lib/voiceDemo";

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


const service = serviceBySlug("ai-receptionist");

export default function AiReceptionistPage() {
  return (
    <>
      {/* hasAudio flips to true once the ElevenLabs VO is muxed into the
          clips — until then the renders are silent (Veo Lite has no audio
          track) and the sound toggle would be a broken promise. */}
      <ReceptionHero
        callClipSrc={VERA.pickup}
        toCameraClipSrc={VERA.turn}
        toCameraLoops={VERA.turnLoops}
        posterSrc={VERA.poster}
        portrait={VERA.portrait}
        cropX={VERA.cropX}
        hasAudio={false}
      />
      <SmoothScroll />
      <NightSpine />
      <LazyVoicePill waitForHero />

      <main id="main" className="relative z-10">
        {/* ---- One call, one booked job; then the cards ------------ */}
        <CallStory />

        {/* ---- The pitch ------------------------------------------- */}
        <section className="border-t border-ink-800 px-6 py-24 md:px-10 md:py-36">
          <div className="mx-auto max-w-5xl">
            <Reveal>
              <p className="eyebrow mb-8">AI receptionist</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.04em] text-ink-100 md:text-6xl">
                A missed call can be a missed job.
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="accent-line mt-6 text-2xl text-signal-500 md:text-4xl">
                Vera answers, day or night.
              </p>
              <p className="mt-6 max-w-md font-mono text-xs tracking-[0.08em] text-ink-400 uppercase">
                Vera is an AI assistant, and she tells every caller so.
              </p>
            </Reveal>
          </div>
        </section>

        <PainAndSteps slug="ai-receptionist" />

        {/* ---- What we spotted ------------------------------------- */}
        <ProblemSection chips={service.chips} />

        {/* ---- CTA -------------------------------------------------- */}
        <section className="border-t border-ink-800 px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <p className="eyebrow mb-8">
                {CALLS_ON ? "Try it before you buy it" : DEMO_SOON_NOTE}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] text-ink-100 md:text-7xl">
                {CALLS_ON ? "Talk to one." : "Hear her answer."}
                <br />
                <span className="accent-line font-normal text-signal-500">
                  {CALLS_ON ? "Right now." : "On your own number."}
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mx-auto mt-6 max-w-md text-sm text-ink-400">
                {CALLS_ON
                  ? "No form, no sales call. Pick a business type and have a real conversation in your browser."
                  : "The live demo in your browser is coming soon. Book a call and hear Vera on your own number."}
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                {CALLS_ON ? (
                  <>
                    <Link href="#studio" className="pill pill-solid">
                      Open the voice studio
                    </Link>
                    <Link href="/contact" className="pill pill-ghost">
                      Book a call instead
                    </Link>
                  </>
                ) : (
                  <>
                    <Link href="/contact" className="pill pill-solid">
                      Book a call
                    </Link>
                    <Link href="#studio" className="pill pill-ghost">
                      See the voice studio
                    </Link>
                  </>
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---- Voice studio --------------------------------------- */}
        <section id="studio" aria-labelledby="studio-title" className="relative z-10 border-t border-ink-800 bg-ink-950 pt-24 pb-28 md:pt-32">
          <div className="mx-auto mb-16 max-w-5xl px-6 md:mb-20 md:px-10">
            <p className="eyebrow mb-6">Voice studio</p>
            <h2 id="studio-title" className="max-w-3xl font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.045em] text-ink-100 md:text-7xl">
              Pick a business.
              <br />
              <span className="accent-line font-normal text-signal-500">
                {CALLS_ON ? "Then just talk." : "See how she answers."}
              </span>
            </h2>
            <p className="mt-6 max-w-lg text-ink-400">
              {CALLS_ON
                ? "These are the same agents we ship to clients. The only difference is yours knows your business. Nothing to install, nothing to sign up for."
                : "These are the same agents we ship to clients. The only difference is yours knows your business. Talking to her in your browser is coming soon."}
            </p>
          </div>
          <VoiceStudio />
        </section>

        <ServiceFaq slug="ai-receptionist" />

        <div id="plan" className="relative z-10 bg-ink-950">
          <SinglePlan slug="answer" />
        </div>
      </main>
    </>
  );
}

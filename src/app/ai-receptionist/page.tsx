import type { Metadata } from "next";
import Link from "next/link";
import { VoiceStudio } from "@/components/VoiceStudio";
import { ReceptionHero } from "@/components/ReceptionHero";
import { VERA } from "@/lib/veraMedia";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CallStory } from "@/components/CallStory";
import { PainAndSteps, ServiceFaq, ServiceIncludes } from "@/components/ServiceDetail";
import { serviceBySlug } from "@/content/services";
import { NightSpine } from "@/components/NightSpine";
import { Reveal } from "@/components/Reveal";
import { CALLS_ON } from "@/lib/voiceDemo";

export const metadata: Metadata = {
  title: "AI receptionist",
  description:
    "Vera picks up the calls you can't get to, day or night, books the job and texts you the details.",
  alternates: { canonical: "/ai-receptionist" },
};

/** AI receptionist: Vera's hero, one call story, how she works, the studio, questions. */


const service = serviceBySlug("ai-receptionist");

export default function AiReceptionistPage() {
  return (
    <>
      {/* hasAudio flips to true once the ElevenLabs VO is muxed into the
          clips, until then the renders are silent (Veo Lite has no audio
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

      <main id="main" className="relative z-10">
        {/* ---- One call, one booked job; then the cards ------------ */}
        <CallStory />

        <PainAndSteps slug="ai-receptionist" />

        {CALLS_ON ? (
          <>
        {/* ---- CTA -------------------------------------------------- */}
          <section className="border-t border-ink-800 px-6 py-20 md:px-10 md:py-28">
            <div className="mx-auto max-w-3xl text-center">
              <Reveal>
                <p className="eyebrow mb-8">
                  Hear her first
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] text-ink-100 md:text-7xl">
                  {CALLS_ON ? "Talk to one." : "Hear her answer."}
                  <br />
                  <span className="hp-soft">
                    {CALLS_ON ? "Right now." : "On your own number."}
                  </span>
                </h2>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mx-auto mt-6 max-w-lg text-lg text-ink-200">
                  {CALLS_ON
                    ? "Pick a business and talk to her in your browser."
                    : "Book a call and hear Vera on your own number."}
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="mt-10 flex flex-wrap justify-center gap-3">
                  {CALLS_ON ? (
                    <>
                      <Link href="#studio" className="pill pill-ghost">
                        Open the voice studio
                      </Link>
                      <Link href="/contact" className="pill pill-book">
                        Book a call
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link href="/contact" className="pill pill-book">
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
                <span className="hp-soft">
                  {CALLS_ON ? "Then just talk." : "See how she answers."}
                </span>
              </h2>
              <p className="mt-6 max-w-lg text-lg text-ink-200">
                {CALLS_ON
                  ? "The same agents we set up for clients. Yours knows your business."
                  : "The same agents we set up for clients. Talking in your browser is coming soon."}
              </p>
            </div>
            <VoiceStudio />
          </section>
          </>
        ) : (
          <section className="border-t border-ink-800 px-6 py-20 md:px-10 md:py-28">
            <div className="mx-auto max-w-5xl">
              <h2 className="h-display text-4xl md:text-6xl">
                Hear her on your own number.
                <span className="hp-soft block">We set up a test line on the first call.</span>
              </h2>
              <Link href="/contact" className="pill pill-book mt-10">
                Book a 15-minute call
              </Link>
            </div>
          </section>
        )}

        <ServiceIncludes service={service} />

        <ServiceFaq slug="ai-receptionist" />
      </main>
    </>
  );
}

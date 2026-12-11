import type { Metadata } from "next";
import Link from "next/link";
import { VoiceStudio } from "@/components/VoiceStudio";

export const metadata: Metadata = {
  title: "Voice agents",
  description:
    "Talk to a live AI voice agent in your browser. Pick a business type — realtor, front desk, dental, restaurant — and have a real conversation.",
};

export default function VoiceAgentsPage() {
  return (
    <>
      <header className="flex items-center justify-between px-6 py-6 md:px-10">
        <Link
          href="/"
          aria-label="Indielabs home"
          className="flex items-center gap-2.5"
        >
          <span
            aria-hidden="true"
            className="block h-2 w-2 rounded-full bg-signal-500"
          />
          <span className="font-display text-sm font-bold tracking-[0.14em] text-ink-100">
            INDIELABS
          </span>
        </Link>
        <Link href="/contact" className="pill pill-ghost">
          Book a call
        </Link>
      </header>

      <main className="pt-10 pb-28 md:pt-20">
        <div className="mx-auto mb-16 max-w-5xl px-6 md:mb-20 md:px-10">
          <p className="eyebrow mb-6">Voice studio</p>
          <h1 className="max-w-3xl font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.045em] text-ink-100 md:text-7xl">
            Pick a business.
            <br />
            <span className="accent-line font-normal text-signal-500">
              Then just talk.
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-ink-400">
            These are the same agents we ship to clients — the only difference
            is yours knows your business. Nothing to install, nothing to sign
            up for.
          </p>
        </div>

        <VoiceStudio />
      </main>

      <footer className="border-t border-ink-800 px-6 py-10 md:px-10">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-display text-sm font-bold tracking-[0.14em] text-ink-300">
            INDIELABS
          </span>
          <Link href="/" className="text-xs text-ink-500 hover:text-ink-300">
            ← Back home
          </Link>
        </div>
      </footer>
    </>
  );
}

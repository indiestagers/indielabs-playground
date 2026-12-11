import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Book a call",
  description:
    "Tell us where the time goes. We'll tell you honestly whether AI is the answer.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader cta={false} />

      <main className="pt-10 pb-24 md:pt-20">
        <div className="mx-auto grid max-w-5xl gap-16 px-6 md:grid-cols-2 md:gap-20 md:px-10">
          <div>
            <p className="eyebrow mb-6">Book a call</p>
            <h1 className="font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.045em] text-ink-100 md:text-6xl">
              Tell us where
              <br />
              <span className="accent-line font-normal text-signal-500">
                the time goes.
              </span>
            </h1>
            <p className="mt-6 max-w-sm text-ink-400">
              Twenty minutes, no deck. We&apos;ll tell you honestly whether AI
              is the answer for your bottleneck — sometimes it isn&apos;t, and
              we&apos;d rather say so than sell you a build.
            </p>

            <div className="mt-10 border-t border-ink-800 pt-8">
              <p className="eyebrow mb-3">Prefer to just try it?</p>
              <Link href="/voice-agents" className="pill pill-ghost">
                Talk to an agent first <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <ContactForm />
        </div>
      </main>

      <SiteFooter />
    </>
  );
}

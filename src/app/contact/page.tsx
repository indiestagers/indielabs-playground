import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { CALLS_ON } from "@/lib/voiceDemo";

export const metadata: Metadata = {
  title: "Book a call",
  description:
    "A 15-minute call: how you handle calls and leads today, what we'd change, and a price.",
};

export default function ContactPage() {
  return (
    <>
      <main id="main" className="pt-[calc(var(--header-h)+3rem)] pb-24 md:pt-[calc(var(--header-h)+6rem)]">
        <div className="mx-auto grid max-w-5xl gap-16 px-5 md:grid-cols-2 md:items-start md:gap-20 md:px-10">
          <div>
            <p className="eyebrow mb-6">Book a 15-minute call</p>
            <h1 className="h-display hp-title text-balance text-4xl md:text-6xl">
              Let&apos;s see where you&apos;re losing jobs.
            </h1>
            <p className="mt-6 max-w-md text-lg text-ink-200 lg:text-xl">
              In 15 minutes we look at how you handle calls and leads today, show
              you what we&apos;d change and give you a price. If you&apos;re
              already covered, we&apos;ll tell you.
            </p>
            <p className="mt-4 max-w-md text-ink-300">Based in Kansas City. No long-term contract. Month to month.</p>
            <h2 className="mt-12 font-display text-2xl font-bold tracking-[-0.02em] text-ink-100">What happens next</h2>
            <ol className="contact-next mt-5 space-y-4 text-lg text-ink-200">
              <li><span>1</span>On the call, we look at how calls and leads reach you today.</li>
              <li><span>2</span>You get a written price for the plan that fits.</li>
              <li><span>3</span>If you go ahead, we set it up in accounts you own. If not, that&apos;s the end of it.</li>
            </ol>
            <p className="mt-5 max-w-md text-ink-300">The call is free, and there&apos;s no obligation.</p>

          </div>

          <ContactForm />
          {CALLS_ON ? (
              <div className="border-t border-ink-800 pt-8 md:col-start-1 md:border-t-0 md:pt-0">
                <p className="eyebrow mb-3">Want to hear Vera first?</p>
                <Link href="/ai-receptionist#studio" className="pill pill-ghost">
                  Talk to Vera first <span aria-hidden="true">→</span>
                </Link>
              </div>
            ) : null}
        </div>
      </main>

    </>
  );
}

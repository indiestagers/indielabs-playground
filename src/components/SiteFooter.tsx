import Link from "next/link";
import { CALLS_ON } from "@/lib/voiceDemo";

/** Short on purpose: where we are, the questions page, and the one button. */
export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-ink-800 bg-ink-950">
      <div className="page flex flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-10 md:py-14">
        <div>
          <Link href="/" aria-label="Indielabs, home" className="inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="block h-2 w-2 rounded-full bg-signal-500" />
            <span aria-hidden="true" className="font-display text-sm font-bold tracking-[0.14em] text-ink-100">
              INDIELABS
            </span>
          </Link>
          <p className="mt-4 text-ink-300">Made with care in Kansas City.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <li>
              <Link href="/faq" className="footer-link">
                Questions
              </Link>
            </li>
            {CALLS_ON ? (
              <li>
                <Link href="/ai-receptionist#studio" className="footer-link">
                  Talk to Vera
                </Link>
              </li>
            ) : null}
            <li>
              <Link href="/contact" className="pill pill-book">
                Book a call
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="page px-5 pb-8 text-sm text-ink-400 md:px-10">© {new Date().getFullYear()} Indielabs</div>
    </footer>
  );
}

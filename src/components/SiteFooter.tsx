import Link from "next/link";
import { SERVICES } from "@/content/services";
import { CALLS_ON } from "@/lib/voiceDemo";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-ink-800 bg-ink-950">
      <div className="page grid gap-12 px-5 py-12 md:grid-cols-[1.2fr_1fr_1fr] md:px-10 md:py-16">
        <div>
          <Link href="/" aria-label="Indielabs, home" className="inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="block h-2 w-2 rounded-full bg-signal-500" />
            <span aria-hidden="true" className="font-display text-sm font-bold tracking-[0.14em] text-ink-100">
              INDIELABS
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-ink-300">
            Calls, follow-up, ads and websites for local service businesses.
            Based in Kansas City.
          </p>
        </div>
        <nav aria-label="Services">
          <p className="eyebrow mb-4">What we build</p>
          <ul className="space-y-3">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={s.href} className="footer-link">
                  {s.nav}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <p className="eyebrow mb-4">Talk to us</p>
          <ul className="space-y-3">
            <li><Link href="/#plans" className="footer-link">Plans</Link></li>
            <li><Link href="/contact" className="footer-link">Book a call</Link></li>
            {CALLS_ON ? <li><Link href="/ai-receptionist#studio" className="footer-link">Talk to Vera</Link></li> : null}
          </ul>
        </nav>
      </div>
      <div className="page flex flex-col gap-2 border-t border-ink-800 px-5 py-6 text-sm text-ink-300 sm:flex-row sm:justify-between md:px-10">
        <span>© {new Date().getFullYear()} Indielabs.</span>
        <span>Vera is an AI assistant. Industry research is linked next to each figure.</span>
      </div>
    </footer>
  );
}

import Link from "next/link";

/**
 * Header/footer for every page except home — the hero carries its own nav so
 * it can sit over the robot render without a background.
 */

export function SiteHeader({ cta = true }: { cta?: boolean }) {
  return (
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
      <nav className="flex items-center gap-2">
        <Link
          href="/voice-agents"
          className="pill pill-ghost hidden sm:inline-flex"
        >
          Voice agents
        </Link>
        {cta ? (
          <Link href="/contact" className="pill pill-solid">
            Book a call
          </Link>
        ) : null}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-800 px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-display text-sm font-bold tracking-[0.14em] text-ink-300">
          INDIELABS
        </span>
        <span className="text-xs text-ink-600">
          © {new Date().getFullYear()} Indielabs. AI that earns its keep.
        </span>
      </div>
    </footer>
  );
}

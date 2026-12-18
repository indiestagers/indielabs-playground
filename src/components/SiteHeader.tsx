"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SERVICES } from "@/content/services";

/**
 * One header for every page. Fixed, transparent over the top of a page, then a
 * dark blurred bar once the reader has scrolled. Height is the `--header-h`
 * token, which `scroll-padding-top` also reads, so anchor jumps and keyboard
 * focus never land underneath it.
 *
 * Under 1024px the links fold into a full-screen sheet: Esc closes it, focus
 * returns to the button, and the page behind can't scroll.
 */

const LINKS = [
  ...SERVICES.map((s) => ({ href: s.href, label: s.nav })),
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // The sheet is open for the path it was opened on, so navigating closes it
  // without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean) => setOpenOn(v ? pathname : null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("menu-open");
    const first = sheetRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        buttonRef.current?.focus();
        return;
      }
      // Keep Tab inside the sheet while it is open.
      if (e.key !== "Tab" || !sheetRef.current) return;
      const items = Array.from(
        sheetRef.current.querySelectorAll<HTMLElement>("a, button"),
      );
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    // The sheet is hidden by CSS at lg+; close it so focus and scroll lock go too.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => {
      if (!desktop.matches) return;
      setOpenOn(null);
      buttonRef.current?.blur();
    };
    desktop.addEventListener("change", onDesktop);
    return () => {
      root.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  // The Pages export uses trailing slashes ("/crm/"); dev does not.
  const here = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  const isCurrent = (href: string) => !href.includes("#") && here === href;

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header
        data-scrolled={scrolled || open ? "" : undefined}
        className="site-header fixed inset-x-0 top-0 z-50"
      >
        <div className="page flex h-[var(--header-h)] items-center justify-between gap-6 px-5 md:px-10">
          <Link
            href="/"
            aria-label="Indielabs, home"
            className="flex shrink-0 items-center gap-2.5"
          >
            <span
              aria-hidden="true"
              className="block h-2 w-2 rounded-full bg-signal-500"
            />
            <span
              aria-hidden="true"
              className="font-display text-sm font-bold tracking-[0.14em] text-ink-100"
            >
              INDIELABS
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isCurrent(l.href) ? "page" : undefined}
                    className="nav-link"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact" className="pill pill-book whitespace-nowrap">
              Book a call
            </Link>
            <button
              ref={buttonRef}
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(!open)}
              className="menu-button lg:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Menu"}</span>
              <span aria-hidden="true" className="menu-glyph" data-open={open ? "" : undefined}>
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        ref={sheetRef}
        hidden={!open}
        className="menu-sheet fixed inset-0 z-40 lg:hidden"
      >
        <nav aria-label="Menu" className="flex h-full flex-col justify-between px-5 pt-[calc(var(--header-h)+2rem)] pb-10">
          <ul className="flex flex-col">
            {LINKS.map((l, i) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isCurrent(l.href) ? "page" : undefined}
                  className="menu-link"
                  style={{ ["--i" as string]: i }}
                >
                  <span className="eyebrow w-8">{String(i + 1).padStart(2, "0")}</span>
                  {/* Non-breaking hyphens: "follow-up" never splits across lines. */}
                  <span className="menu-label"><span>{l.label.replace(/-/g, "\u2011")}</span></span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="eyebrow">Open 24/7. So is Vera.</p>
        </nav>
      </div>
    </>
  );
}

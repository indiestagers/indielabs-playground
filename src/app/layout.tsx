import type { Metadata } from "next";
import { Archivo, Inter, Instrument_Serif, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TalkToMe } from "@/components/TalkToMe";

// Display: wide technical grotesque for the oversized occluded words.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  // "optional": no late font swap, so the first paint is the final paint
  // (a swap re-paints the hero text and pushes mobile LCP back; it also
  // caused a small layout shift). Preloaded fonts still arrive in time on
  // any normal connection.
  display: "optional",
  weight: ["600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  // "optional": no late font swap, so the first paint is the final paint
  // (a swap re-paints the hero text and pushes mobile LCP back; it also
  // caused a small layout shift). Preloaded fonts still arrive in time on
  // any normal connection.
  display: "optional",
});

// The one emotional line per section. Italic only.
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  // "optional": no late font swap, so the first paint is the final paint
  // (a swap re-paints the hero text and pushes mobile LCP back; it also
  // caused a small layout shift). Preloaded fonts still arrive in time on
  // any normal connection.
  display: "optional",
  weight: "400",
  style: "italic",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  // "optional": no late font swap, so the first paint is the final paint
  // (a swap re-paints the hero text and pushes mobile LCP back; it also
  // caused a small layout shift). Preloaded fonts still arrive in time on
  // any normal connection.
  display: "optional",
});

/** Set on the GitHub Pages export only (next.config.ts). Same-origin
 *  everything: no third-party scripts, media or connections. */
const STATIC_CSP = process.env.NEXT_PUBLIC_STATIC_CSP
  ? [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "media-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-src 'none'",
    ].join("; ")
  : null;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://indielabs.ai"),
  title: {
    default: "Indielabs: AI receptionists, ads, follow-up and websites",
    template: "%s | Indielabs",
  },
  description:
    "We answer your calls, run your Google ads, chase your leads and build your website, with AI doing the night shift. For businesses without a tech team.",
  openGraph: {
    type: "website",
    siteName: "Indielabs",
    title: "Indielabs: your business, after you close",
    description:
      "AI receptionists, Google ads, lead follow-up and websites for businesses without a tech team.",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  referrer: "strict-origin-when-cross-origin",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${instrument.variable} ${geistMono.variable} h-full antialiased`}
    >
      {STATIC_CSP ? (
        <head>
          {/* Static hosts can't send headers, so the policy rides in a meta
              tag. Inline script/style stay allowed: Next's static export
              inlines its bootstrap and styles (no nonces without a server). */}
          <meta httpEquiv="Content-Security-Policy" content={STATIC_CSP} />
        </head>
      ) : null}
      <body className="grain min-h-full flex flex-col bg-ink-950 text-ink-100">
        <SiteHeader />
        {children}
        <SiteFooter />
        <TalkToMe />
      </body>
    </html>
  );
}

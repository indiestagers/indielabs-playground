import type { Metadata } from "next";
import { Archivo, Inter, Instrument_Serif, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

// Display: wide technical grotesque for the oversized occluded words.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// The one emotional line per section. Italic only.
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://indielabs.ai"),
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
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${instrument.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="grain min-h-full flex flex-col bg-ink-950 text-ink-100">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

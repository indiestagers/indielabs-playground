import type { Metadata } from "next";
import { Archivo, Inter, Instrument_Serif, Geist_Mono } from "next/font/google";
import "./globals.css";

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
    default: "Indielabs — AI that answers your phone",
    template: "%s | Indielabs",
  },
  description:
    "Custom AI voice agents that answer, qualify, and book — plus the automations behind them. Built for businesses that don't have a tech team.",
  openGraph: {
    type: "website",
    siteName: "Indielabs",
    title: "Indielabs — AI that answers your phone",
    description:
      "Custom AI voice agents that answer, qualify, and book — plus the automations behind them.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${instrument.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="grain min-h-full flex flex-col bg-ink-950 text-ink-100">
        {children}
      </body>
    </html>
  );
}

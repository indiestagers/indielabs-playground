import type { Metadata } from "next";
import { StaticRedirect } from "@/components/StaticRedirect";

export const metadata: Metadata = {
  title: "Services",
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function ServicesMoved() {
  return <StaticRedirect to="/#services" label="our services" />;
}

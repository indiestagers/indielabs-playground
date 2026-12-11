import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { AdAuction } from "@/components/signature/AdAuction";
import { serviceBySlug } from "@/content/services";

const service = serviceBySlug("ads");

export const metadata: Metadata = {
  title: service.name,
  description: service.summary,
  alternates: { canonical: service.href },
};

export default function Page() {
  return <ServicePage service={service} signature={<AdAuction />} />;
}

import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { InboxReads } from "@/components/signature/InboxReads";
import { serviceBySlug } from "@/content/services";

const service = serviceBySlug("automations");

export const metadata: Metadata = {
  title: service.name,
  description: service.summary,
  alternates: { canonical: service.href },
};

export default function Page() {
  return <ServicePage service={service} signature={<InboxReads />} />;
}

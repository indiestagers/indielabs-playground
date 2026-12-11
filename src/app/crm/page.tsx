import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { PipelineChase } from "@/components/signature/PipelineChase";
import { serviceBySlug } from "@/content/services";

const service = serviceBySlug("crm");

export const metadata: Metadata = {
  title: service.name,
  description: service.summary,
  alternates: { canonical: service.href },
};

export default function Page() {
  return <ServicePage service={service} signature={<PipelineChase />} />;
}

import type { Metadata } from "next";
import { HospitalsView } from "@/components/pages/HospitalsView";
import { SITE_META } from "@/data/site-data";

export const metadata: Metadata = {
  title: { absolute: `Explore Hospitals | ${SITE_META.name}` },
  description: SITE_META.description,
};

export default function HospitalsPage() {
  return <HospitalsView />;
}

import type { Metadata } from "next";
import { WhyMalaysiaView } from "@/components/pages/WhyMalaysiaView";
import { SITE_META } from "@/data/site-data";

export const metadata: Metadata = {
  title: { absolute: `Why Malaysia | ${SITE_META.name}` },
  description: SITE_META.description,
};

export default function WhyMalaysiaPage() {
  return <WhyMalaysiaView />;
}

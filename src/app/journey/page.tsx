import type { Metadata } from "next";
import { JourneyView } from "@/components/pages/JourneyView";
import { SITE_META } from "@/data/site-data";

export const metadata: Metadata = {
  title: { absolute: `Your Journey | ${SITE_META.name}` },
  description: SITE_META.description,
};

export default function JourneyPage() {
  return <JourneyView />;
}

import type { Metadata } from "next";
import { ServicesView } from "@/components/pages/ServicesView";
import { SITE_META } from "@/data/site-data";

export const metadata: Metadata = {
  title: { absolute: `Our Services | ${SITE_META.name}` },
  description: SITE_META.description,
};

export default function ServicesPage() {
  return <ServicesView />;
}

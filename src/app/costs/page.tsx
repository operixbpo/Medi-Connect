import type { Metadata } from "next";
import { CostsView } from "@/components/pages/CostsView";
import { SITE_META } from "@/data/site-data";

export const metadata: Metadata = {
  title: { absolute: `Costs and Planning | ${SITE_META.name}` },
  description: SITE_META.description,
};

export default function CostsPage() {
  return <CostsView />;
}

import type { Metadata } from "next";
import { AboutView } from "@/components/pages/AboutView";
import { SITE_META } from "@/data/site-data";

export const metadata: Metadata = {
  title: { absolute: `About | ${SITE_META.name}` },
  description: SITE_META.description,
};

export default function AboutPage() {
  return <AboutView />;
}

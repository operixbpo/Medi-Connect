import type { Metadata } from "next";
import { HomeView } from "@/components/pages/HomeView";
import { SITE_META } from "@/data/site-data";

export const metadata: Metadata = {
  title: { absolute: `Care in Malaysia | ${SITE_META.name}` },
  description: SITE_META.description,
};

export default function HomePage() {
  return <HomeView />;
}

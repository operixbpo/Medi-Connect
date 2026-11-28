import type { Metadata } from "next";
import { PreviewNotesView } from "@/components/pages/PreviewNotesView";
import { SITE_META } from "@/data/site-data";

export const metadata: Metadata = {
  title: { absolute: `Preview Notes | ${SITE_META.name}` },
  description: SITE_META.description,
};

export default function PreviewNotesPage() {
  return <PreviewNotesView />;
}

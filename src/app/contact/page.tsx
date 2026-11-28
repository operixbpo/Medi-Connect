import type { Metadata } from "next";
import { ContactView } from "@/components/pages/ContactView";
import { SITE_META } from "@/data/site-data";

export const metadata: Metadata = {
  title: { absolute: `Contact | ${SITE_META.name}` },
  description: SITE_META.description,
};

export default function ContactPage() {
  return <ContactView />;
}

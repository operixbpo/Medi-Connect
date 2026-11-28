import type { Metadata } from "next";
import { HospitalProfileView } from "@/components/pages/HospitalProfileView";
import { getHospitalBySlug, SITE_META } from "@/data/site-data";

const hospital = getHospitalBySlug("prince-court");

export const metadata: Metadata = {
  title: { absolute: `${hospital.name} | ${SITE_META.name}` },
  description: SITE_META.description,
};

export default function PrinceCourtPage() {
  return <HospitalProfileView hospital={hospital} />;
}

import type { Metadata } from "next";
import { HospitalProfileView } from "@/components/pages/HospitalProfileView";
import { getHospitalBySlug, SITE_META } from "@/data/site-data";

const hospital = getHospitalBySlug("sunway");

export const metadata: Metadata = {
  title: { absolute: `${hospital.name} | ${SITE_META.name}` },
  description: SITE_META.description,
};

export default function SunwayPage() {
  return <HospitalProfileView hospital={hospital} />;
}

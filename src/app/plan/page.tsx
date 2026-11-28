import type { Metadata } from "next";
import { PlanView } from "@/components/pages/PlanView";
import { SITE_META } from "@/data/site-data";

export const metadata: Metadata = {
  title: { absolute: `Plan My Visit | ${SITE_META.name}` },
  description: SITE_META.description,
};

export default async function PlanPage({
  searchParams,
}: {
  searchParams: Promise<{ help?: string; hospital?: string }>;
}) {
  const params = await searchParams;
  return (
    <PlanView
      initialHelp={typeof params.help === "string" ? params.help : ""}
      initialHospital={
        typeof params.hospital === "string" ? params.hospital : ""
      }
    />
  );
}

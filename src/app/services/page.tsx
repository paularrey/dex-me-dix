import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { getAllServices } from "@/lib/queries";
import { ServicesClient } from "./services-client";

export const metadata: Metadata = {
  title: "Laboratory Services",
  description:
    "Explore blood, urine, microbiology, hormonal, inflammation, nutrition, immunology, gastric, drug screening and specialist diagnostic testing at DexMedix in Makurdi, led by John Ugwu Benjamin, a Medical Laboratory Scientist with a Clinical Chemical Pathologist Specialty.",
};

export default async function ServicesPage() {
  const services = await getAllServices();

  return (
    <>
      <PageHeader
        eyebrow="Our tests"
        title="Every test,"
        accent="one place"
        description="Browse diagnostic testing across multiple departments, from routine blood and urine tests to hormonal, microbiology, inflammation, nutrition and specialist investigations. Guided by our principle: diagnosis before medications."
        crumbs={[{ label: "Services" }]}
      />

      <ServicesClient services={services} />
    </>
  );
}

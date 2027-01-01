import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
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

      <Section className="bg-cloud-100">
        <Container>
          <div className="grid items-center gap-8 rounded-[2rem] bg-white p-6 shadow-card sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,0.7fr)]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-crimson-700">
                More from DexMedix
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-950">
                Our services and more
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-600">
                Explore our diagnostic services, including DNA paternity
                testing in Makurdi, Benue State, offered in collaboration with
                MyafroDNA.
              </p>
              <ButtonLink href="/dna-paternity-testing" className="mt-6">
                DNA Paternity Testing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
            <figure className="mx-auto w-full max-w-[20rem]">
              <Image
                src="/images/dexmedix-services-flyer.png"
                alt="DexMedix Diagnostics services flyer listing DNA paternity testing, consultations, fertility investigations and laboratory tests in Makurdi"
                width={625}
                height={1600}
                sizes="(min-width: 1024px) 320px, 80vw"
                className="h-auto w-full rounded-2xl"
              />
              <figcaption className="mt-3 text-center text-sm font-semibold text-navy-600">
                OUR SERVICES and MORE.....
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>
    </>
  );
}

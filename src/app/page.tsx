import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { ServicesBento } from "@/components/home/services-bento";
import { HowItWorks } from "@/components/home/how-it-works";
import { TestPackages } from "@/components/home/packages";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { FaqSection } from "@/components/home/faq";
import { FinalCta } from "@/components/home/final-cta";
import {
  getFeaturedServices,
  getFeaturedPackagesWithTests,
} from "@/lib/queries";
import { site } from "@/lib/site";

const homeTitle = "DexMedix Diagnostics | Medical Laboratory in Makurdi";
const homeDescription =
  "Meet John Ugwu Benjamin, Founder and Medical Director of DexMedix Diagnostics. Book laboratory tests and health screening in Makurdi, Benue State, guided by diagnosis before medications.";

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: site.url,
    siteName: site.name,
    title: homeTitle,
    description: homeDescription,
    images: [
      {
        url: "/images/dexmedix-founder-john-ugwu-benjamin.png",
        width: 768,
        height: 768,
        alt: "John Ugwu Benjamin, Founder, CEO and Medical Director of DexMedix Diagnostics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: ["/images/dexmedix-founder-john-ugwu-benjamin.png"],
  },
};

export default async function HomePage() {
  // Static catalogue data (src/data) — no database access at build or runtime.
  const [services, packages] = await Promise.all([
    getFeaturedServices(),
    getFeaturedPackagesWithTests(),
  ]);

  return (
    <>
      <Hero />
      <ServicesBento services={services} />
      <HowItWorks />
      <TestPackages packages={packages} />
      <WhyChooseUs />
      <FaqSection />
      <FinalCta />
    </>
  );
}

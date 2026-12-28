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
  keywords: [
    "medical laboratory Makurdi",
    "diagnostic laboratory Makurdi",
    "medical laboratory Benue State",
    "laboratory tests Makurdi",
    "blood test Makurdi",
    "home sample collection Makurdi",
    "health screening Makurdi",
    "laboratory services Benue",
    "DexMedix Diagnostics",
  ],
  authors: [{ name: "John Ugwu Benjamin", url: site.founderLinkedIn }],
  creator: "John Ugwu Benjamin",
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalBusiness",
            "@id": `${site.url}/#organization`,
            name: `${site.name} Diagnostics`,
            url: site.url,
            description: site.description,
            image: `${site.url}/images/dexmedix-founder-john-ugwu-benjamin.png`,
            telephone: site.phoneHref,
            email: site.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: site.address,
              addressLocality: "Makurdi",
              addressRegion: "Benue State",
              addressCountry: "NG",
            },
            founder: {
              "@type": "Person",
              name: "John Ugwu Benjamin",
              jobTitle: "Founder and Medical Director",
              sameAs: [site.founderLinkedIn],
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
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

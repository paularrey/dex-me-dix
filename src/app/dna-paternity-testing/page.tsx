import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  Clock3,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { site } from "@/lib/site";

const pageTitle = "DNA Paternity Testing in Benue State, Makurdi";
const pageDescription =
  "Confidential DNA paternity testing in Makurdi, Benue State, through MyafroDNA in collaboration with DexMedix Diagnostics. Ask about personal, family and legal testing.";
const poster = "/images/dna-paternity-testing-benue.png";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "DNA paternity test Benue State",
    "DNA paternity testing Makurdi",
    "paternity test in Makurdi",
    "MyafroDNA DexMedix Diagnostics",
    "confidential DNA testing Benue",
  ],
  alternates: { canonical: "/dna-paternity-testing" },
  openGraph: {
    type: "website",
    url: `${site.url}/dna-paternity-testing`,
    title: `${pageTitle} | DexMedix Diagnostics`,
    description: pageDescription,
    images: [
      {
        url: poster,
        width: 768,
        height: 1024,
        alt: "DNA paternity testing in Benue State through MyafroDNA and DexMedix Diagnostics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | DexMedix Diagnostics`,
    description: pageDescription,
    images: [poster],
  },
};

const benefits = [
  {
    title: "Confidential handling",
    description:
      "We treat samples, results and personal information with care and discretion. Our team can explain how information is handled before you proceed.",
    Icon: LockKeyhole,
  },
  {
    title: "Clear result timing",
    description:
      "The typical turnaround is 7 working days after sample collection. Ask our team to confirm the expected timeline for your case.",
    Icon: Clock3,
  },
  {
    title: "Simple cheek-swab collection",
    description:
      "A buccal cheek swab is a simple, non-invasive sample collection method suitable for babies, children and adults.",
    Icon: Check,
  },
  {
    title: "Guidance from our team",
    description:
      "Our team will help you understand the process, the type of test you need and how to discuss your report.",
    Icon: ShieldCheck,
  },
];

const reasons = [
  "Personal peace of mind",
  "Family clarification",
  "Legal purposes",
  "Child support",
  "Inheritance",
  "Immigration",
];

const whoNeedsTesting = [
  "Fathers seeking peace of mind, clarity and certainty",
  "Mothers who want to confirm paternity for their child",
  "Families resolving paternity questions",
  "People with immigration or embassy testing requirements",
  "Child support, custody and inheritance cases",
  "Birth certificate and name-change purposes",
];

export default function DnaPaternityTestingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: pageTitle,
            serviceType: "DNA paternity testing",
            description: pageDescription,
            areaServed: [
              { "@type": "City", name: "Makurdi" },
              { "@type": "AdministrativeArea", name: "Benue State" },
            ],
            provider: {
              "@type": "MedicalBusiness",
              name: "DexMedix Diagnostics",
              url: site.url,
            },
            image: `${site.url}${poster}`,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <PageHeader
        eyebrow="MyafroDNA in collaboration with DexMedix Diagnostics"
        title="DNA Paternity Testing"
        accent="in Benue State"
        description="Are you in Benue State and need a DNA paternity test? Get information and guidance in Makurdi through the MyafroDNA and DexMedix Diagnostics partnership."
        crumbs={[{ label: "Services", href: "/services" }, { label: "DNA Paternity Testing" }]}
      />

      <Section className="bg-white">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.8fr)] lg:gap-16">
            <div>
              <Badge tone="crimson">
                MyafroDNA + DexMedix Diagnostics
              </Badge>
              <h2 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
                Clear answers, closer to home
              </h2>
              <p className="mt-5 text-base leading-relaxed text-navy-600">
                At <strong>DexMedix Diagnostics</strong>, in collaboration
                with <strong>MyafroDNA</strong>, we provide access to DNA
                paternity testing for people in Makurdi and across Benue State.
                You can ask about your options without travelling to Abuja or
                Lagos for initial guidance.
              </p>
              <p className="mt-4 text-base leading-relaxed text-navy-600">
                Paternity testing may help with personal peace of mind, family
                clarification, legal purposes, child support, inheritance or
                immigration requirements.
              </p>
              <h3 className="mt-7 font-heading text-lg font-extrabold text-navy-950">
                Whether it is for:
              </h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {reasons.map((reason) => (
                  <li
                    key={reason}
                    className="rounded-xl bg-cloud-100 px-4 py-3 text-sm font-semibold text-navy-700"
                  >
                    {reason}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-navy-600">
                We are here to help you get clear information with compassion
                and discretion. For legal or official use, ask in advance about
                the required test type, identification and sample-collection
                procedure.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/contact">
                  Ask about DNA testing
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href={`tel:${site.phoneHref}`} variant="outline">
                  Call {site.phone}
                </ButtonLink>
              </div>
            </div>
            <figure className="mx-auto w-full max-w-[30rem] overflow-hidden rounded-[2rem] bg-cloud-100 p-3 shadow-card">
              <Image
                src={poster}
                alt="DNA paternity testing in Benue State: MyafroDNA in collaboration with DexMedix Diagnostics, with results typically in seven working days"
                width={768}
                height={1024}
                sizes="(min-width: 1024px) 480px, 90vw"
                className="h-auto w-full rounded-2xl"
                priority
              />
              <figcaption className="px-3 py-4 text-center text-sm font-semibold text-navy-700">
                DNA PATERNITY TESTING IN BENUE STATE, MAKURDI
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      <Section className="bg-cloud-100">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-crimson-700">
              Why choose DexMedix?
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
              Support through every step
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-600">
              The supplied MyafroDNA service information describes testing
              processed through an accredited laboratory and advertises 99.9%
              accuracy. Test scope and reported accuracy depend on the case;
              ask our team what applies to your test before booking.
            </p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ title, description, Icon }) => (
              <li
                key={title}
                className="rounded-2xl bg-white p-6 shadow-soft"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-crimson-100 text-crimson-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-extrabold text-navy-950">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {description}
                </p>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-navy-500">
            The advertised turnaround is 7 working days after sample
            collection; actual timing can vary. Any quoted accuracy figure is
            not a guarantee of an individual outcome. Our team can explain
            sample collection, payment options and available test types before
            you decide.
          </p>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-crimson-700">
                Who needs a DNA paternity test?
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-950">
                Testing for different needs
              </h2>
              <ul className="mt-6 grid gap-3">
                {whoNeedsTesting.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-navy-100 px-4 py-3 text-sm leading-relaxed text-navy-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[2rem] bg-navy-950 p-7 text-white sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                Next step
              </p>
              <h2 className="mt-3 font-heading text-2xl font-extrabold">
                Get guidance before you book
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/85">
                Tell us whether you need a personal, family or legally
                admissible paternity test. Requirements can differ, so confirm
                the process and documents before sample collection.
              </p>
              <ButtonLink href="/contact" variant="white" className="mt-6">
                Contact DexMedix
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

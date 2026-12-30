import type { Metadata } from "next";
import Image from "next/image";
import {
  BadgeCheck,
  Award,
  GraduationCap,
  ArrowRight,
  HeartHandshake,
  Microscope,
} from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Founder & Medical Director",
  description:
    "Meet John Ugwu Benjamin, Founder, CEO and Medical Director of DexMedix Diagnostics in Makurdi, Nigeria. Licensed Medical Laboratory Scientist with a Clinical Chemical Pathologist Specialty.",
  authors: [{ name: "John Ugwu Benjamin", url: site.founderLinkedIn }],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "John Ugwu Benjamin | Founder & Medical Director | DexMedix",
    description:
      "Meet John Ugwu Benjamin, Founder and Medical Director of DexMedix Diagnostics, a medical laboratory in Makurdi, Nigeria.",
    url: "/about",
    images: [
      {
        url: "/images/founder-john-ugwu-benjamin.png",
        alt: "John Ugwu Benjamin, Founder, CEO and Medical Director of DexMedix Diagnostics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "John Ugwu Benjamin | Founder & Medical Director | DexMedix",
    description:
      "Meet John Ugwu Benjamin, Founder and Medical Director of DexMedix Diagnostics in Makurdi, Nigeria.",
    images: ["/images/founder-john-ugwu-benjamin.png"],
  },
};

const values = [
  {
    title: "Accuracy",
    body: "Every test is calibrated and every result is verified, because clinical decisions depend on dependable findings.",
    Icon: Microscope,
  },
  {
    title: "Integrity",
    body: "We treat every sample and report with honesty, care and respect for the person behind the result.",
    Icon: Award,
  },
  {
    title: "Service",
    body: "We work to make accurate, ethical diagnostics more accessible to people across Benue State and beyond.",
    Icon: HeartHandshake,
  },
  {
    title: "Community",
    body: "Community health outreaches and free testing for widows and vulnerable groups are part of our commitment to give back.",
    Icon: HeartHandshake,
  },
];

const expertise = [
  "Clinical Chemical Pathology",
  "Organ function, metabolic and biochemical profiling",
  "Liver and kidney function testing",
  "Haematology, microbiology, serology and urinalysis",
  "Hormonal, fertility, thyroid and reproductive testing",
  "Molecular and genetic diagnostics, including DNA paternity testing and PCR",
  "Infectious disease testing, including HIV, hepatitis B and C, malaria, typhoid and viral load testing",
  "Quality management and laboratory best practice",
];

const qualifications = [
  "Licensed and certified Medical Laboratory Scientist",
  "Clinical Chemical Pathology specialist",
  "Medical Laboratory Science Council of Nigeria (MLSCN), RA/MLS",
  "Associate Member, Medical Laboratory Science Council of Nigeria (AMLSCN)",
  "Associate Member, African Society of Laboratory Medicine (ASLM)",
  "Best Graduating Student, Clinical Chemical Pathology, Ebonyi State University",
  "Alumnus, Ahmadu Bello University, Zaria",
  "A decade of clinical diagnostic experience",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Diagnostic before medications"
        titleVariant="accent"
        description="DexMedix Diagnostics was founded by John Ugwu Benjamin, a licensed Medical Laboratory Scientist with a Clinical Chemical Pathologist Specialty, to bring accurate, ethical and affordable diagnostics to Benue State and beyond."
        crumbs={[{ label: "About" }]}
      />

      {/* Story */}
      <Section className="bg-white" ariaLabelledBy="story-title">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
            <Reveal className="relative mx-auto w-full max-w-md">
              <div
                aria-hidden="true"
                className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-blush-200"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-cloud-100 shadow-card">
                <Image
                  src="/images/founder-john-ugwu-benjamin.png"
                  alt="John Ugwu Benjamin, Founder, CEO and Medical Director of DexMedix Diagnostics"
                  fill
                  sizes="(min-width: 1024px) 35vw, 90vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={100}>
              <SectionHeader
                align="left"
                id="story-title"
                eyebrow="Founder, CEO & Medical Director"
                title="John Ugwu Benjamin"
                accent="B.MLS, MLT, M.Sc, AMLSCN, ASLM"
              />
              <p className="mt-5 text-base leading-relaxed text-navy-500">
                John is a licensed Medical Laboratory Scientist with a Clinical
                Chemical Pathologist Specialty and a decade of hands-on
                experience in diagnostic medicine. He founded DexMedix
                Diagnostics in Makurdi with a clear conviction: diagnosis
                should come before medications. A right diagnosis helps clinicians choose care
                based on evidence; a wrong one can lead to inappropriate
                treatment and wasted resources.
              </p>
              <p className="mt-4 text-base leading-relaxed text-navy-500">
                He studied at Ahmadu Bello University (ABU), Zaria, and
                Ebonyi State University (EBSU), where he graduated as the
                department&apos;s Best Graduating Student in Clinical Chemical
                Pathology. He currently serves in the Department of Clinical
                Chemical Pathology at Federal Medical Centre (FMC), Makurdi,
                handling biochemical investigations that support clinical
                decisions.
              </p>
              <p className="mt-4 text-base leading-relaxed text-navy-500">
                That experience informs his vision for DexMedix: a diagnostic
                centre doctors can trust and patients can rely on, where every
                sample is treated as a person waiting for answers and every
                result is handled with care and integrity.
              </p>
              <blockquote className="mt-6 border-l-4 border-crimson-600 pl-5 font-heading text-lg font-semibold leading-relaxed text-navy-800">
                “At DEXMEDIX, we don&apos;t just run tests. We provide answers
                that guide treatment, restore hope, and save lives. We take
                your trust seriously and will always give you the truth in your
                result, with accuracy and with care.”
                <cite className="mt-3 block font-sans text-sm font-bold not-italic text-crimson-700">
                  John Ugwu Benjamin, CEO/MD
                </cite>
              </blockquote>
              <ButtonLink href="/book" className="mt-8">
                Book a Test
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Mission / Vision */}
      <Section className="bg-cloud-100" ariaLabelledBy="mv-title">
        <Container>
          <SectionHeader
            id="mv-title"
            eyebrow="Mission & Vision"
            title="Accurate diagnostics for"
            accent="better decisions"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal className="h-full">
              <div className="flex h-full flex-col rounded-[2rem] bg-white p-8 shadow-card sm:p-10">
                <Badge tone="crimson">Our Mission</Badge>
                <p className="mt-6 text-lg leading-relaxed text-navy-600">
                  To bring accurate, affordable and ethical diagnostics to
                  people across Benue State and beyond, helping clinicians make
                  informed decisions before treatment begins.
                </p>
              </div>
            </Reveal>
            <Reveal delay={90} className="h-full">
              <div className="grain flex h-full flex-col rounded-[2rem] bg-navy-950 p-8 text-white shadow-card sm:p-10">
                <Badge tone="amber">Our Vision</Badge>
                <p className="mt-6 text-lg leading-relaxed text-white/80">
                  To build a diagnostic centre that doctors can trust and
                  patients can rely on, where each result is handled with
                  precision, integrity and respect for the person behind it.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section className="bg-blush-100" ariaLabelledBy="values-title">
        <Container>
          <SectionHeader
            id="values-title"
            eyebrow="Our Values"
            title="Quality · Accuracy · Care"
            description="The standards John Ugwu Benjamin brings to DexMedix Diagnostics."
          />
          <Reveal delay={60}>
            <ul className="mt-10 flex flex-wrap justify-center gap-3">
              {values.map(({ title, Icon }, i) => (
                <li key={title}>
                  <span
                    className={cn(
                      "inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold shadow-soft",
                      i % 2 === 0 ? "bg-cloud-100" : "bg-white",
                      "text-navy-800"
                    )}
                  >
                    <Icon className="h-4 w-4 text-crimson-700" aria-hidden="true" />
                    {title}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <dl className="mx-auto mt-12 grid max-w-4xl gap-x-10 gap-y-6 sm:grid-cols-2">
              {values.map(({ title, body }) => (
                <div key={title} className="border-t-2 border-crimson-700/15 pt-4">
                  <dt className="text-sm font-extrabold text-navy-950">{title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-navy-500">
                    {body}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </Section>

      {/* Expertise and professional qualifications */}
      <Section className="bg-white" ariaLabelledBy="expertise-title">
        <Container>
          <SectionHeader
            id="expertise-title"
            eyebrow="Clinical expertise"
            title="Specialist knowledge,"
            accent="carefully applied"
            description="John's clinical practice spans chemical pathology and a broad range of diagnostic disciplines."
          />
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <Reveal>
              <h3 className="font-heading text-xl font-extrabold text-navy-950">
                Areas of expertise
              </h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {expertise.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-2xl bg-cloud-100 p-4 text-sm leading-relaxed text-navy-700">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-crimson-700" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={90}>
              <h3 className="font-heading text-xl font-extrabold text-navy-950">
                Education & professional qualifications
              </h3>
              <ul className="mt-5 space-y-3">
                {qualifications.map((item) => (
                  <li key={item} className="flex items-start gap-3 border-b border-cloud-200 pb-3 text-sm leading-relaxed text-navy-600">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-crimson-700" aria-hidden="true" />
                    {item}
                  </li>
                ))}
                <li className="flex items-start gap-3 border-b border-cloud-200 pb-3 text-sm leading-relaxed text-navy-600">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-crimson-700" aria-hidden="true" />
                  Currently serving at Federal Medical Centre, Makurdi
                </li>
              </ul>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* CTA strip */}
      <Section className="grain bg-navy-950 text-white">
        <Container className="text-center">
          <Reveal>
            <Badge tone="amber" className="mx-auto">
              Book online 24/7
            </Badge>
            <h2 className="mx-auto mt-5 max-w-2xl font-heading text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl md:text-5xl">
              Ready when you are
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/90">
              Book a test in under two minutes, visit the lab — or let our
              phlebotomist come to you.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/book" size="lg">
                Book a Test
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/contact" variant="white" size="lg">
                Contact us
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

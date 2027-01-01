import type { Metadata } from "next";
import Image from "next/image";
import {
  BadgeCheck,
  Award,
  GraduationCap,
  ArrowRight,
  HeartHandshake,
  LockKeyhole,
  Microscope,
  ShieldCheck,
  Timer,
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
    "Meet John Ugwu Benjamin, Founder, CEO and Medical Director of DexMedix Diagnostics in Makurdi, Nigeria. Licensed and Certified Medical Laboratory Scientist with a Clinical Chemical Pathologist Specialty.",
  authors: [{ name: "John Ugwu Benjamin", url: site.founderLinkedIn }],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "John Ugwu Benjamin | Founder & Medical Director | DexMedix",
    description:
      "Meet John Ugwu Benjamin, Founder and Medical Director of DexMedix Diagnostics, a medical laboratory in Makurdi, Nigeria.",
    url: "/about",
    images: [
      {
        url: "/images/dexmedix-social-preview.png",
        width: 1024,
        height: 1024,
        alt: "DexMedix Diagnostics logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "John Ugwu Benjamin | Founder & Medical Director | DexMedix",
    description:
      "Meet John Ugwu Benjamin, Founder and Medical Director of DexMedix Diagnostics in Makurdi, Nigeria.",
    images: ["/images/dexmedix-social-preview.png"],
  },
};

const values = [
  {
    title: "Accuracy",
    body: "Every test is calibrated and every result is verified, because clinical decisions depend on dependable findings.",
    Icon: Microscope,
  },
  {
    title: "Confidentiality",
    body: "We protect personal information and test results, treating every record with discretion and respect.",
    Icon: LockKeyhole,
  },
  {
    title: "Rapid (TAT) Turnaround Time",
    body: "We work to deliver test results promptly while maintaining careful checks and dependable accuracy.",
    Icon: Timer,
  },
  {
    title: "Integrity",
    body: "We treat every sample and report with honesty, care and respect for the person behind the result.",
    Icon: ShieldCheck,
  },
  {
    title: "Compassionate Care",
    body: "We meet every person with empathy, respect and clear communication throughout their care.",
    Icon: HeartHandshake,
  },
];

const expertise = [
  "Molecular and genetic diagnostics, including DNA paternity testing, PCR and viral load testing",
  "Clinical Chemical Pathology",
  "Hormonal, fertility, thyroid and reproductive testing",
  "Organ function, metabolic and biochemical profiling",
  "Liver and kidney function testing",
  "Quality management and laboratory best practice",
];

const qualifications = [
  "Best Graduating Student, Clinical Chemical Pathology Department, Ebonyi State University",
  "Licensed and certified Medical Laboratory Scientist",
  "Clinical Chemical Pathology specialist",
  "Medical Laboratory Science Council of Nigeria (MLSCN), RA/MLS",
  "Associate Member, Medical Laboratory Science Council of Nigeria (AMLSCN BENUE STATE)",
  "Associate Member, African Society of Laboratory Medicine (ASLM)",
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
        description={
          <>
            <strong>DexMedix</strong> Diagnostics was founded by John Ugwu
            Benjamin, a licensed and certified Medical Laboratory Scientist
            with a Clinical Chemical Pathologist Specialty, to bring accurate,
            ethical and affordable diagnostics to Benue State and beyond.
          </>
        }
        crumbs={[{ label: "About" }]}
      />

      {/* Story */}
      <Section className="bg-white" ariaLabelledBy="story-title">
        <Container>
          <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-16">
            <Reveal className="relative mx-auto w-full max-w-[30rem] lg:mx-0">
              <div className="relative aspect-[768/803] w-full">
                <Image
                  src="/images/founder-john-ugwu-benjamin-about.png"
                  alt="John Ugwu Benjamin, Founder, CEO and Medical Director of DexMedix Diagnostics"
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="hero-founder-mask object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="about-portrait-fade pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[36%]"
                />
              </div>
            </Reveal>

            <Reveal delay={100}>
              <SectionHeader
                align="left"
                id="story-title"
                eyebrow="Founder, CEO & Medical Director"
                title="John Ugwu Benjamin"
              />
              <p className="mt-2 text-sm font-normal not-italic text-navy-500">
                B.MLS, M.Sc, MLT, AMLSCN, ASLM
              </p>
              <div className="mt-5 flex max-w-xl items-center gap-4 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 sm:p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-crimson-700 text-white">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-crimson-700">
                    Academic distinction
                  </p>
                  <h3 className="mt-0.5 font-heading text-lg font-extrabold leading-tight text-navy-950 sm:text-xl">
                    Best Graduating Student
                  </h3>
                  <p className="mt-1 text-sm leading-snug text-navy-600">
                    Clinical Chemical Pathology Department - Ebonyi State
                    University
                  </p>
                </div>
              </div>
              <p className="mt-4 text-base leading-relaxed text-navy-500">
                John is a licensed and certified Medical Laboratory Scientist
                with a Clinical Chemical Pathologist Specialty and a decade of
                hands-on experience in diagnostic medicine. He founded{" "}
                <strong>DexMedix</strong>{" "}
                Diagnostics in Makurdi with a clear conviction: diagnosis
                should come before medications. A right diagnosis helps clinicians choose care
                based on evidence; a wrong one can lead to inappropriate
                treatment and wasted resources.
              </p>
              <p className="mt-4 text-base leading-relaxed text-navy-500">
                After studying at Ahmadu Bello University (ABU), Zaria, and
                Ebonyi State University (EBSU), he now serves in the Department
                of Clinical Chemical Pathology at Federal Medical Centre (FMC),
                Makurdi, handling biochemical investigations that support
                clinical decisions.
              </p>
              <p className="mt-4 text-base leading-relaxed text-navy-500">
                That experience informs his vision for{" "}
                <strong>DexMedix</strong>: a diagnostic
                centre doctors can trust and patients can rely on, where every
                sample is treated as a person waiting for answers and every
                result is handled with care and integrity.
              </p>
              <blockquote className="mt-6 border-l-4 border-crimson-600 pl-5 font-heading text-lg font-semibold leading-relaxed text-navy-800">
                <p>
                  At <strong>DEXMEDIX</strong>,
                  <br />
                  We don&apos;t just run tests!
                  <br />
                  We don&apos;t just want you well!
                  <br />
                  WE WANT YOU WHOLE!
                </p>
                <p className="mt-4">
                  We provide answers that guide treatment, restore hope, and
                  save lives. We take your trust seriously and will always give
                  you the truth in your result, with accuracy and with care.
                </p>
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

      {/* DexMedix team and launch photos */}
      <Section className="bg-cloud-100" ariaLabelledBy="team-photos-title">
        <Container>
          <SectionHeader
            id="team-photos-title"
            eyebrow="Our people and milestones"
            title="The DexMedix team"
            accent="in Makurdi"
            description="Meet the licensed, certified and proficient medical professionals of DexMedix Diagnostics and see moments from our official launch and grand opening."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <figure className="overflow-hidden rounded-[2rem] bg-white shadow-card">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/dexmedix-licensed-medical-team.png"
                  alt="DexMedix team of licensed, certified and proficient medical professionals outside the diagnostics centre in Makurdi"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-5 text-sm font-bold leading-relaxed text-navy-800">
                DEXMEDIX TEAM OF LICENSED, CERTIFIED AND PROFICIENT MEDICAL
                PROFESSIONALS.
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-[2rem] bg-white shadow-card">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/dexmedix-official-opening-ceremony.png"
                  alt="DexMedix Diagnostics official launch and grand opening ceremony in Makurdi, Benue State"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-5 text-sm font-bold leading-relaxed text-navy-800">
                OFFICIAL LAUNCH AND GRAND OPENING CEREMONY DAY OF DEXMEDIX
                DIAGNOSTICS.
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      {/* Mission / Vision */}
      <Section className="bg-cloud-100" ariaLabelledBy="mv-title">
        <Container>
          <SectionHeader
            id="mv-title"
            eyebrow="Mission & Vision"
            title="WELLNESS and"
            accent="WHOLENESS"
            className="max-w-none lg:whitespace-nowrap"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal className="h-full">
              <div className="flex h-full flex-col rounded-[2rem] bg-white p-8 shadow-card sm:p-10">
                <Badge tone="crimson">Our Mission</Badge>
                <p className="mt-6 text-lg leading-relaxed text-navy-600">
                  To bring accurate, affordable and accessible medical
                  diagnostic healthcare services to people across Benue State
                  and beyond, helping clinicians make informed decisions before
                  treatment begins.
                </p>
              </div>
            </Reveal>
            <Reveal delay={90} className="h-full">
              <div className="grain flex h-full flex-col rounded-[2rem] bg-navy-950 p-8 text-white shadow-card sm:p-10">
                <Badge tone="amber">Our Vision</Badge>
                <p className="mt-6 text-lg leading-relaxed text-white/80">
                  To build and uphold a diagnostic centre that matches global
                  standards where clinicians and patients can rely on, where
                  each result is handled with precision, integrity and respect
                  for the person behind it.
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
            title="Quality · Accuracy · Compassionate Care"
            className="max-w-none lg:[&>h2]:whitespace-nowrap lg:[&>h2]:text-3xl xl:[&>h2]:text-4xl"
            description={
              <>
                The standards John Ugwu Benjamin brings to <strong>DexMedix</strong>{" "}
                Diagnostics.
              </>
            }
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
          <Reveal className="mb-10 flex justify-center">
            <h2 id="expertise-title" className="m-0 text-base font-normal tracking-normal">
              <Badge tone="amber">Clinical Professional Expertise</Badge>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <Reveal>
              <h3 className="font-heading text-xl font-extrabold text-navy-950">
                Areas of Professional Expertise
              </h3>
              <ul className="mt-5 grid gap-3">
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

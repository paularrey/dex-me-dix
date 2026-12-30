"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ECGLine } from "@/components/ui/ecg-line";

const marqueeItems = [
  "WELLNESS",
  "WHOLENESS",
  "CLARITY FIRST",
  "ACCURATE DIAGNOSTICS",
  "PEACE OF MIND",
  "SOFT LIFE, STRONG VITALS",
  "STEADY PULSE",
  "YOUR HEALTH, OUR PRIORITY",
];

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF6F5] pb-12 pt-24 md:pb-16 md:pt-24">
      <Container>
        <motion.div
          variants={reduce ? undefined : container}
          initial={reduce ? undefined : "hidden"}
          animate={reduce ? undefined : "show"}
          className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12"
        >
          <div className="relative z-10 min-w-0">
            <h1 className="sr-only">DexMedix Diagnostics</h1>

            <motion.div variants={reduce ? undefined : item} className="flex flex-col items-start">
              <span className="relative h-40 w-36 translate-x-2 overflow-hidden bg-[#FAF6F5] sm:h-48 sm:w-44 md:h-60 md:w-56">
                <Image
                  src="/dexmedix-logo.png"
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 768px) 224px, (min-width: 640px) 176px, 144px"
                  className="origin-top scale-[1.68] object-contain object-top mix-blend-multiply"
                />
              </span>
              <h5 className="mt-2 text-2xl font-semibold tracking-tight text-[#0B1633] sm:text-3xl">
                DexMedix
              </h5>
              <p className="mt-0.5 text-xs font-bold uppercase tracking-[0.24em] text-[#B91C2E]">
                Diagnostics
              </p>
            </motion.div>

            <motion.p
              variants={reduce ? undefined : item}
              className="mt-3 text-base font-medium text-[#111827]/90 sm:text-lg"
            >
              Diagnostic Before Medications
            </motion.p>

            <motion.div variants={reduce ? undefined : item} className="mt-3 max-w-md">
              <ECGLine className="h-12" animate />
            </motion.div>

            <motion.div
              variants={reduce ? undefined : item}
              className="hero-marquee mt-4"
              role="group"
              aria-label={marqueeItems.join(" · ")}
            >
              <div className="hero-marquee-track">
                {[false, true].map((duplicate) => (
                  <div
                    key={String(duplicate)}
                    className={`hero-marquee-group${duplicate ? " hero-marquee-group-duplicate" : ""}`}
                    aria-hidden={duplicate}
                  >
                    {marqueeItems.map((phrase) => (
                      <span className="hero-marquee-item" key={phrase}>
                        {phrase}
                        <span className="hero-marquee-separator" aria-hidden="true">·</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.p
              variants={reduce ? undefined : item}
              className="mt-4 max-w-xl text-base leading-relaxed text-[#111827]/80 sm:text-lg"
            >
              Led by a licensed Medical Laboratory Scientist with a Clinical
              Chemical Pathologist Specialty, DexMedix provides diagnostic
              testing in Makurdi, with home sample collection available.
            </motion.p>

            <motion.div variants={reduce ? undefined : item} className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/book"
                className="group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-gradient-to-r from-crimson-700 to-crimson-500 px-8 text-base font-bold text-white shadow-crimson transition hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                Book a Test
                <ArrowRight className="h-4.5 w-4.5 transition group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[52px] items-center rounded-full border-2 border-navy-200 bg-[#FAF6F5] px-8 text-base font-bold text-navy-800 transition hover:border-navy-950"
              >
                Explore Services
              </Link>
            </motion.div>
          </div>

          <motion.div
            variants={reduce ? undefined : item}
            className="relative mx-auto min-w-0 w-full max-w-md lg:max-w-[32rem]"
          >
            <div className="relative aspect-[4/5] w-full">
              <Image
                src="/images/dexmedix-founder-john-ugwu-benjamin2.png"
                alt="John Ugwu Benjamin, Founder, CEO and Medical Director of DexMedix Diagnostics"
                fill
                priority
                sizes="(min-width: 1024px) 44vw, (min-width: 640px) 70vw, 90vw"
                className="hero-founder-mask object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="hero-portrait-fade pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[36%]"
              />
            </div>
            <p className="mt-2 flex items-center justify-center gap-2.5 text-center text-xs font-semibold uppercase tracking-[0.14em] sm:text-sm">
              <span aria-hidden="true" className="h-px w-7 shrink-0 bg-[#B91C2E]/45" />
              <span>
                <span className="text-[#B91C2E]">Founder:</span>{" "}
                <span className="text-[#0B1633]">John Ugwu Benjamin</span>
              </span>
              <span aria-hidden="true" className="h-px w-7 shrink-0 bg-[#B91C2E]/45" />
            </p>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

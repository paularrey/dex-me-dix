"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ECGLine } from "@/components/ui/ecg-line";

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
    <section className="relative overflow-hidden bg-[#FAF6F5] pb-8 pt-20 md:pb-16 md:pt-24">
      <Container>
        <motion.div
          variants={reduce ? undefined : container}
          initial={reduce ? undefined : "hidden"}
          animate={reduce ? undefined : "show"}
          className="grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12"
        >
          <div className="relative z-10 min-w-0">
            <h1 className="sr-only">DexMedix Diagnostics</h1>

            <motion.div variants={reduce ? undefined : item} className="flex flex-col items-center sm:items-start">
              <span className="relative h-32 w-28 translate-x-0 overflow-hidden bg-[#FAF6F5] sm:h-48 sm:w-44 sm:translate-x-2 md:h-60 md:w-56">
                <Image
                  src="/dexmedix-logo.png"
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 768px) 224px, (min-width: 640px) 176px, 144px"
                  className="origin-top scale-[1.82] object-contain object-top mix-blend-multiply sm:scale-[1.72] md:scale-[1.68]"
                />
              </span>
              <h5 className="mt-2 text-center text-5xl font-extrabold tracking-tight text-blue-800 sm:text-left sm:text-6xl lg:text-[80px] lg:leading-none">
                DEXMEDIX
              </h5>
              <p className="mt-0.5 text-center text-xs font-bold uppercase tracking-[0.24em] text-[#B91C2E] sm:text-left">
                Diagnostics
              </p>
            </motion.div>

            <motion.p
              variants={reduce ? undefined : item}
              className="mt-2 text-base font-medium text-[#111827]/90 sm:mt-3 sm:text-lg"
            >
              Diagnosis Before Medications
            </motion.p>

            <motion.div variants={reduce ? undefined : item} className="mt-2 max-w-md sm:mt-3">
              <ECGLine className="h-12" animate />
            </motion.div>

            <motion.p
              variants={reduce ? undefined : item}
              className="mt-4 font-heading text-xl font-extrabold tracking-tight text-[#0B1633] sm:mt-5 sm:text-2xl"
            >
              <span className="inline-block border-b-2 border-blue-200 pb-1 text-blue-800">
                Wellness{" "}
                <span className="font-serif font-semibold italic text-[#B91C2E]">
                  And Wholeness
                </span>
              </span>
            </motion.p>

            <motion.div
              variants={reduce ? undefined : item}
              className="mt-4 max-w-xl space-y-3 rounded-2xl border border-blue-100 border-l-4 border-l-crimson-700 bg-white/90 p-4 text-sm leading-relaxed text-[#111827]/80 shadow-card sm:mt-5 sm:p-5 sm:text-base"
            >
              <p>
                <strong className="font-bold text-[#0B1633]">DEXMEDIX DIAGNOSTICS LTD</strong>{" "}
                is a modern medical laboratory diagnostic facility equipped with standard
                equipment and cutting-edge technology, committed to delivering accurate,
                reliable, and dependable results.
              </p>
              <p>
                Founded by{" "}
                <strong className="font-bold text-[#0B1633]">JOHN UGWU BENJAMIN</strong>, a
                licensed and certified Medical Laboratory Scientist and Clinical Chemical
                Pathologist by specialty, alongside a team of dedicated medical professionals
                and partners, DEXMEDIX was established to bridge the gap between guesswork and
                proper treatment.
              </p>
              <p>
                Because we believe no patient should be treated blindly.{" "}
                <strong className="font-bold text-[#0B1633]">
                  Diagnosis must come before medications.
                </strong>
              </p>
            </motion.div>

            <motion.div variants={reduce ? undefined : item} className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-3">
              <Link
                href="/book"
                className="group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-gradient-to-r from-crimson-700 to-crimson-500 px-4 text-base font-bold text-white shadow-crimson transition hover:-translate-y-0.5 hover:shadow-card-hover sm:px-8"
              >
                Book a Test
                <ArrowRight className="h-4.5 w-4.5 transition group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[52px] items-center rounded-full border-2 border-navy-200 bg-[#FAF6F5] px-4 text-base font-bold text-navy-800 transition hover:border-navy-950 sm:px-8"
              >
                Explore Services
              </Link>
            </motion.div>
          </div>

          <motion.div
            variants={reduce ? undefined : item}
            className="relative mx-auto min-w-0 w-full max-w-md lg:max-w-[32rem]"
          >
            <div className="relative aspect-square w-full sm:aspect-[4/5]">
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
                className="hero-portrait-fade pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[20%] sm:h-[36%]"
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

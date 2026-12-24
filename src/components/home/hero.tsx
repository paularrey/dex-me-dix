"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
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
    <section className="relative overflow-hidden bg-white pt-28 pb-16 md:pt-36 md:pb-24">
      {/* Blurred crimson + navy blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-crimson-200/50 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-navy-200/40 blur-[110px]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-200/30 blur-[100px]" />

      <Container>
        <motion.div
          variants={reduce ? undefined : container}
          initial={reduce ? undefined : "hidden"}
          animate={reduce ? undefined : "show"}
          className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14"
        >
          {/* ------------------------------ Copy ------------------------------ */}
          <div className="relative z-10">
            <motion.div variants={reduce ? undefined : item}>
              <Badge tone="crimson">
                <span className="h-1.5 w-1.5 rounded-full bg-crimson-700" />
                Founded by John Ugwu Benjamin
              </Badge>
            </motion.div>

            <motion.h1
              variants={reduce ? undefined : item}
              className="mt-6 font-heading text-5xl font-extrabold leading-[1.04] tracking-tight text-navy-950 sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
            >
              Accurate tests.
              <br />
              <span className="accent-word">Better</span> decisions.
            </motion.h1>

            {/* Animated ECG underline */}
            <motion.div variants={reduce ? undefined : item} className="mt-2 max-w-md">
              <ECGLine className="h-12" animate />
            </motion.div>

            <motion.p
              variants={reduce ? undefined : item}
              className="mt-5 max-w-xl text-lg leading-relaxed text-navy-500"
            >
              Led by a licensed Medical Laboratory Scientist and Clinical
              Chemical Pathologist, DexMedix provides diagnostic testing in
              Makurdi, with home sample collection available. Our guiding
              principle is simple: diagnosis before medications.
            </motion.p>

            <motion.div variants={reduce ? undefined : item} className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/book"
                className="group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-gradient-to-r from-crimson-700 to-crimson-500 px-8 text-base font-bold text-white shadow-crimson transition hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                Book a Test
                <ArrowRight className="h-4.5 w-4.5 transition group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[52px] items-center rounded-full border-2 border-navy-200 bg-white px-8 text-base font-bold text-navy-800 transition hover:border-navy-950"
              >
                Explore Services
              </Link>
            </motion.div>

          </div>

          {/* ------------------------------ Image ----------------------------- */}
          <motion.div
            variants={reduce ? undefined : item}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden blob-mask bg-navy-100 shadow-[0_40px_90px_-30px_rgba(181,18,43,0.35)]">
              <Image
                src="/images/dexmedix-founder-john-ugwu-benjamin.png"
                alt="John Ugwu Benjamin, Founder, CEO and Medical Director of DexMedix Diagnostics"
                fill
                priority
                sizes="(min-width: 1024px) 44vw, (min-width: 640px) 70vw, 90vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

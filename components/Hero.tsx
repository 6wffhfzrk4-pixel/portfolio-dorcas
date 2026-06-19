"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Asterisk,
  ArrowUpRight,
  Floaty,
  Magnetic,
  Pill,
  TiltCard,
} from "./shared";

const easeOut = [0.21, 0.47, 0.32, 0.98] as const;

const titleLines = [
  "JE CONÇOIS DES",
  "INTERFACES & DES",
  "EXPÉRIENCES DIGITALES",
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  return (
    <section
      ref={heroRef}
      id="accueil"
      className="relative overflow-hidden bg-paper pt-32 pb-16 sm:pt-36 lg:pt-40"
    >
      {/* fond grille + halo */}
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-mist blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Colonne texte */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
          >
            <Pill>Designer UX/UI · Cotonou</Pill>
          </motion.div>

          <h1 className="mt-6 font-display text-[2.6rem] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.2rem]">
            {titleLines.map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.15 + i * 0.1,
                    ease: easeOut,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: easeOut }}
            className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Designer UX/UI basée à Cotonou. Je transforme vos idées en
            interfaces claires, élégantes et pensées pour vos utilisateurs —
            de la recherche aux maquettes prêtes à coder.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.62, ease: easeOut }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic strength={0.5}>
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pr-2 pl-6 text-base font-medium text-paper"
              >
                Discutons
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </Magnetic>
            <a
              href="#projets"
              className="inline-flex items-center gap-2 text-base font-medium text-ink underline-offset-4 hover:underline"
            >
              Voir mes projets
            </a>
          </motion.div>
        </div>

        {/* Colonne visuelle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: easeOut }}
          style={{ y: portraitY }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* Astérisque décoratif */}
          <Floaty
            className="absolute -top-6 -left-4 z-20 text-ink"
            amplitude={8}
            duration={6}
          >
            <Asterisk className="h-12 w-12" />
          </Floaty>

          <TiltCard
            intensity={9}
            glow
            className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-mist shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)]"
          >
            <Image
              src="/dorcas-hero.jpg"
              alt="Dorcas Sodokin, designer UX/UI"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 28rem"
              className="object-cover object-top grayscale transition-all duration-700 ease-out group-hover:grayscale-0"
            />

            {/* Badge flottant haut-droit */}
            <div className="absolute right-4 top-4 rounded-2xl border border-line bg-paper/90 px-4 py-2 shadow-lg backdrop-blur">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ink" />
                </span>
                <span className="text-xs font-semibold text-ink">
                  Disponible pour vos projets
                </span>
              </div>
            </div>

            {/* Tag flottant bas */}
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-ink/90 px-5 py-3 text-paper shadow-xl backdrop-blur">
              <p className="text-sm font-medium">
                Design d&apos;interface &amp; d&apos;expérience
              </p>
            </div>
          </TiltCard>

          {/* petite carte flottante */}
          <Floaty
            className="absolute -bottom-6 -left-6 z-20 hidden sm:block"
            amplitude={10}
            duration={7}
            delay={0.5}
          >
            <div className="rounded-2xl border border-line bg-paper px-4 py-3 shadow-xl">
              <p className="font-display text-2xl font-bold leading-none">
                UX / UI
              </p>
              <p className="mt-1 text-xs text-muted">de l&apos;idée à l&apos;écran</p>
            </div>
          </Floaty>
        </motion.div>
      </div>
    </section>
  );
}

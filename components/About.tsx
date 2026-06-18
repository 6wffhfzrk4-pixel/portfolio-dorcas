"use client";

import { motion } from "framer-motion";
import {
  Asterisk,
  Pill,
  Reveal,
  staggerChild,
  staggerParent,
} from "./shared";

const SKILLS = [
  "Recherche UX",
  "Wireframing",
  "Prototypage",
  "Design System",
  "UI Design",
  "Design mobile",
];

export default function About() {
  return (
    <section id="a-propos" className="bg-paper py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* En-tête */}
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Reveal>
              <Pill>À propos</Pill>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.9rem]">
                Designer UX/UI, à vos côtés de l&apos;idée à l&apos;interface
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Je ne fais pas que dessiner des écrans, je résous des
                problèmes. De la recherche utilisateur au design system, je
                conçois des produits digitaux où l&apos;esthétique sert
                l&apos;usage. Mon objectif&nbsp;: des expériences premium,
                cohérentes et faciles à prendre en main.
              </p>
            </Reveal>
          </div>

          {/* Visuel d'appoint */}
          <Reveal delay={0.15}>
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl border border-line bg-mist">
              <div className="bg-grid absolute inset-0 opacity-70" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Asterisk className="h-16 w-16 text-ink/15" />
              </div>
              <div className="absolute bottom-4 left-4 rounded-full border border-line bg-paper px-4 py-1.5 text-xs font-medium text-muted">
                Cotonou · Bénin
              </div>
            </div>
          </Reveal>
        </div>

        {/* Carte sombre + compétences */}
        <Reveal delay={0.1}>
          <div className="relative mt-8 overflow-hidden rounded-[2rem] bg-ink p-8 text-paper sm:p-12">
            <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-50" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/5 blur-2xl" />

            <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div>
                <p className="font-display text-2xl font-bold leading-snug sm:text-3xl">
                  L&apos;esthétique au service de l&apos;usage.
                </p>
                <p className="mt-4 max-w-md text-white/60">
                  Une méthode claire, des livrables propres et des interfaces
                  prêtes à être codées — du premier croquis au prototype final.
                </p>
              </div>

              <motion.ul
                variants={staggerParent}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                className="flex flex-wrap gap-3 lg:justify-end"
              >
                {SKILLS.map((skill) => (
                  <motion.li
                    key={skill}
                    variants={staggerChild}
                    className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/90 transition-colors hover:bg-white hover:text-ink"
                  >
                    {skill}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

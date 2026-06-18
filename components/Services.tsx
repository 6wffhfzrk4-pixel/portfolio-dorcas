"use client";

import { motion } from "framer-motion";
import { Pill, Reveal, staggerChild, staggerParent } from "./shared";

type Service = {
  title: string;
  desc: string;
  icon: React.ReactNode;
};

const I = {
  className: "h-6 w-6",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const SERVICES: Service[] = [
  {
    title: "Recherche UX",
    desc: "Entretiens, personas et analyse des besoins pour des décisions fondées sur l'utilisateur.",
    icon: (
      <svg viewBox="0 0 24 24" {...I}>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    ),
  },
  {
    title: "Wireframing & Architecture",
    desc: "Arborescence, user flows et wireframes pour des parcours clairs et logiques.",
    icon: (
      <svg viewBox="0 0 24 24" {...I}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 9v12" />
      </svg>
    ),
  },
  {
    title: "UI Design",
    desc: "Maquettes haute-fidélité élégantes, lisibles et fidèles à votre identité.",
    icon: (
      <svg viewBox="0 0 24 24" {...I}>
        <path d="M12 19l7-7a3 3 0 0 0-4-4l-7 7-1 5 5-1Z" />
        <path d="M14 6l4 4" />
      </svg>
    ),
  },
  {
    title: "Design System",
    desc: "Composants, styles et règles réutilisables pour une cohérence à grande échelle.",
    icon: (
      <svg viewBox="0 0 24 24" {...I}>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    title: "Prototypage interactif",
    desc: "Prototypes cliquables pour tester, valider et présenter avant de coder.",
    icon: (
      <svg viewBox="0 0 24 24" {...I}>
        <path d="M5 3v18l5-4 5 4V3" />
        <path d="M5 3h10" />
      </svg>
    ),
  },
  {
    title: "Design mobile & desktop",
    desc: "Des interfaces responsive, pensées pour chaque écran, du mobile au desktop.",
    icon: (
      <svg viewBox="0 0 24 24" {...I}>
        <rect x="2" y="4" width="14" height="10" rx="1.5" />
        <rect x="15" y="9" width="7" height="11" rx="1.5" />
        <path d="M2 18h9" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-ink py-24 text-paper sm:py-28">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -top-32 right-1/4 h-80 w-80 rounded-full bg-white/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <Pill dark>Ce que je fais</Pill>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.9rem]">
            Je conçois des expériences qui comptent, pas de simples écrans
          </h2>
        </Reveal>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.title}
              variants={staggerChild}
              className="group relative bg-ink p-8 transition-colors duration-300 hover:bg-white/[0.04]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-paper transition-colors duration-300 group-hover:bg-paper group-hover:text-ink">
                {service.icon}
              </div>
              <h3 className="mt-6 font-display text-xl font-bold tracking-tight">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

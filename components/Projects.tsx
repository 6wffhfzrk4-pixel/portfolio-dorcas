"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Pill, Reveal, TiltCard } from "./shared";

type Project = {
  name: string;
  tagline: string;
  desc: string;
  tags: string[];
  variant: 1 | 2;
  soon?: boolean;
};

const PROJECTS: Project[] = [
  {
    name: "FESTIN",
    tagline: "Traiteur événementiel · Cotonou",
    desc: "Application web desktop pour une entreprise de catering. Conception UX/UI complète : 11 écrans, parcours personnalisés selon l'événement (anniversaires, mariages).",
    tags: ["Recherche", "Architecture de l'info", "UI Design"],
    variant: 1,
  },
  {
    name: "SURA",
    tagline: "Tiers de confiance immobilier · Bénin",
    desc: "Application web mobile-first qui vérifie l'identité des démarcheurs (KYC) et sécurise la mise en relation locataire · démarcheur vérifié · propriétaire. Réservation de visite avec paiement Mobile Money.",
    tags: ["Recherche UX", "Design System", "UI Design"],
    variant: 2,
  },
];

const PLACEHOLDERS: Pick<Project, "name" | "tagline">[] = [
  { name: "Projet 03", tagline: "Étude de cas à venir" },
  { name: "Projet 04", tagline: "Étude de cas à venir" },
];

function Thumb({ variant, label }: { variant: 1 | 2; label: string }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-ink">
      <div className="bg-grid-dark absolute inset-0 opacity-40" />
      {variant === 1 ? (
        <svg
          viewBox="0 0 400 250"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#ffffff" strokeOpacity="0.18" fill="none" strokeWidth="1">
            {Array.from({ length: 8 }).map((_, i) => (
              <circle key={i} cx="200" cy="125" r={20 + i * 22} />
            ))}
          </g>
          <rect
            x="150"
            y="75"
            width="100"
            height="100"
            rx="12"
            fill="#ffffff"
            fillOpacity="0.06"
            stroke="#ffffff"
            strokeOpacity="0.2"
          />
        </svg>
      ) : (
        <svg
          viewBox="0 0 400 250"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1">
            {Array.from({ length: 14 }).map((_, i) => (
              <line key={i} x1={i * 30} y1="0" x2={i * 30 - 120} y2="250" />
            ))}
          </g>
          <rect
            x="160"
            y="55"
            width="80"
            height="140"
            rx="14"
            fill="#ffffff"
            fillOpacity="0.06"
            stroke="#ffffff"
            strokeOpacity="0.25"
          />
        </svg>
      )}
      <span className="absolute left-5 top-5 font-display text-3xl font-bold tracking-tight text-white/90">
        {label}
      </span>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projets" className="bg-paper py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <Pill>Projets</Pill>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.9rem]">
                Découvrez mes projets
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              Voir tous les projets
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </a>
          </Reveal>
        </div>

        {/* Projets phares */}
        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
            >
              <TiltCard
                intensity={5}
                glow
                className="group h-full rounded-[2rem] border border-line bg-paper p-5 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] transition-shadow duration-300 hover:shadow-[0_30px_70px_-30px_rgba(0,0,0,0.45)]"
              >
                <Thumb variant={project.variant} label={project.name} />
                <div className="px-2 pt-6 pb-2">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight">
                        {project.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-muted">
                        {project.tagline}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {project.desc}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line bg-mist px-3 py-1 text-xs font-medium text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </div>

        {/* Placeholders */}
        <div className="mt-7 grid gap-7 sm:grid-cols-2">
          {PLACEHOLDERS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div className="flex h-full min-h-[160px] flex-col justify-between rounded-[2rem] border border-dashed border-line bg-mist/50 p-7">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-bold tracking-tight text-muted">
                    {p.name}
                  </span>
                  <span className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-muted">
                    Bientôt
                  </span>
                </div>
                <p className="mt-6 text-sm text-muted">{p.tagline}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

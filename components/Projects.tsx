"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Pill, Reveal, TiltCard } from "./shared";

type Project = {
  name: string;
  tagline: string;
  desc: string;
  tags: string[];
  image: string;
  soon?: boolean;
};

const PROJECTS: Project[] = [
  {
    name: "FESTIN",
    tagline: "Traiteur événementiel · Cotonou",
    desc: "Application web desktop pour une entreprise de catering. Conception UX/UI complète : 11 écrans, parcours personnalisés selon l'événement (anniversaires, mariages).",
    tags: ["Recherche", "Architecture de l'info", "UI Design"],
    image: "/project-festin.png",
  },
  {
    name: "SÛRA",
    tagline: "Tiers de confiance immobilier · Bénin",
    desc: "Application web mobile-first qui vérifie l'identité des démarcheurs (KYC) et sécurise la mise en relation locataire · démarcheur vérifié · propriétaire. Réservation de visite avec paiement Mobile Money.",
    tags: ["Recherche UX", "Design System", "UI Design"],
    image: "/project-sura.png",
  },
];

const PLACEHOLDERS: Pick<Project, "name" | "tagline">[] = [
  { name: "Projet 03", tagline: "Étude de cas à venir" },
  { name: "Projet 04", tagline: "Étude de cas à venir" },
];

function Thumb({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-ink">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 45vw"
        className="object-cover grayscale transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
      />
      {/* liseré interne discret */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10" />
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
                <Thumb src={project.image} alt={`Maquette du projet ${project.name}`} />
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

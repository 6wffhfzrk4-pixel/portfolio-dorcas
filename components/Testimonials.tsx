"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pill, Reveal } from "./shared";

const TESTIMONIALS = [
  {
    quote:
      "Dorcas fait partie des étudiantes au plus grand potentiel que j'ai eu à encadrer. Elle ne dessine pas seulement de belles interfaces : elle identifie le vrai problème de l'utilisateur et y répond avec une rigueur rare. C'est précisément ce qu'on attend d'un designer UX/UI — apporter des solutions concrètes que personne d'autre ne sait résoudre.",
    name: "M. Juste A.",
    role: "Professeur de Design UX/UI",
    initials: "J",
  },
  {
    quote:
      "J'ai rarement vu une élève comprendre aussi vite que le design n'est pas une décoration, mais une réponse à un besoin réel. Dorcas transforme des contraintes complexes en parcours simples et élégants. Je suis convaincu qu'elle apportera de vraies solutions, là où seul un bon designer UX/UI fait la différence.",
    name: "M. Malick",
    role: "Enseignant · Design d'interface",
    initials: "M",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = TESTIMONIALS[index];

  // Défilement auto : 7 s, en pause au survol, minuteur réarmé à chaque
  // changement d'index (donc aussi quand on clique une pastille).
  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = setTimeout(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => clearTimeout(id);
  }, [index, paused]);

  return (
    <section className="bg-paper py-24 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <div className="flex justify-center">
            <Pill>Témoignages</Pill>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.9rem]">
            Ce qu&apos;on dit de mon travail
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative mt-12 rounded-[2rem] border border-line bg-mist/50 p-8 sm:p-12"
          >
            <span className="pointer-events-none absolute left-8 top-4 font-display text-7xl leading-none text-ink/10">
              &ldquo;
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
              >
                <p className="relative mx-auto max-w-2xl font-display text-xl font-medium leading-relaxed text-ink sm:text-2xl">
                  {t.quote}
                </p>
                <div className="mt-8 flex items-center justify-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink font-display text-base font-bold text-paper">
                    {t.initials}
                  </span>
                  <div className="text-left">
                    <p className="font-semibold text-ink">{t.name}</p>
                    <p className="text-sm text-muted">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Pagination */}
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Témoignage ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index ? "w-7 bg-ink" : "w-2.5 bg-line hover:bg-muted"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

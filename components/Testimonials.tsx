"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pill, Reveal } from "./shared";

/**
 * ➜ À REMPLACER par de vrais témoignages.
 * Gardez la même structure et changez quote / name / role.
 */
const TESTIMONIALS = [
  {
    quote:
      "Espace réservé à un témoignage client. Remplacez ce texte par un retour réel sur la collaboration, la qualité des livrables et l'impact du design.",
    name: "Nom du client",
    role: "Rôle · Entreprise",
  },
  {
    quote:
      "Deuxième emplacement de témoignage. Un mot sur la clarté du process, le respect des délais ou la facilité de prise en main des interfaces livrées.",
    name: "Nom du client",
    role: "Rôle · Entreprise",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = TESTIMONIALS[index];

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
          <div className="relative mt-12 rounded-[2rem] border border-line bg-mist/50 p-8 sm:p-12">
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
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink font-display text-sm font-bold text-paper">
                    {t.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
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

"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Asterisk, Magnetic, Sparkle } from "./shared";

const easeOut = [0.21, 0.47, 0.32, 0.98] as const;

export default function CtaFinal() {
  return (
    <section id="contact" className="bg-paper px-5 pb-24 sm:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-ink px-6 py-20 text-center text-paper sm:px-12 sm:py-28">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-40" />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />

        <motion.div
          aria-hidden
          className="absolute left-8 top-10 text-paper/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <Asterisk className="h-14 w-14" />
        </motion.div>
        <Sparkle className="absolute bottom-12 right-12 h-8 w-8 text-paper/20" />

        <div className="relative">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="mx-auto max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Lançons votre projet ensemble
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: easeOut }}
            className="mx-auto mt-6 max-w-xl text-base text-white/60 sm:text-lg"
          >
            Vous avez une idée, un produit ou une interface à concevoir ?
            Discutons-en et donnons-lui une forme claire et soignée.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: easeOut }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Magnetic strength={0.5}>
              <a
                href="mailto:dorcasgazelle98@gmail.com"
                className="group inline-flex items-center gap-3 rounded-full bg-paper py-2 pr-2 pl-6 text-base font-medium text-ink"
              >
                Envoyer un message
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </Magnetic>
            <a
              href="https://wa.me/2290142447744"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-base font-medium text-paper transition-colors hover:bg-white/10"
            >
              WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Pill, Reveal, TiltCard } from "./shared";

type Step = {
  num: string;
  title: string;
  desc: string;
  /** position desktop (en %) */
  pos: { left: string; top: string };
  /** plage de scrollYProgress où la carte apparaît */
  range: [number, number];
};

const STEPS: Step[] = [
  {
    num: "01",
    title: "Découvrir",
    desc: "Brief, recherche utilisateur, persona & besoins. On part de vos objectifs et de vos utilisateurs.",
    pos: { left: "54%", top: "0%" },
    range: [0.0, 0.07],
  },
  {
    num: "02",
    title: "Structurer",
    desc: "Arborescence, user flows, wireframes. La structure avant la couleur, pour des parcours évidents.",
    pos: { left: "4%", top: "25%" },
    range: [0.2, 0.33],
  },
  {
    num: "03",
    title: "Designer",
    desc: "Maquettes haute-fidélité, design system, composants. Une interface cohérente, jusqu'au moindre détail.",
    pos: { left: "54%", top: "50%" },
    range: [0.45, 0.58],
  },
  {
    num: "04",
    title: "Livrer",
    desc: "Prototype interactif, handoff Figma, fichiers prêts à coder. Tout est documenté et transmissible.",
    pos: { left: "4%", top: "75%" },
    range: [0.68, 0.81],
  },
];

/* Tracé complet (4 sous-chemins) dans un espace 0–100, dessiné via pathLength */
const ROUTE =
  "M72,22 C60,33 38,30 27,34 M24,48 C38,56 60,55 72,58 M72,72 C60,82 40,80 27,84 M24,95 C45,103 66,100 80,95";

function StepCard({ step }: { step: Step }) {
  return (
    <TiltCard
      intensity={7}
      glow
      className="group relative h-full rounded-[1.75rem] border border-line bg-paper p-6 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.3)] transition-shadow duration-300 hover:shadow-[0_30px_60px_-25px_rgba(0,0,0,0.4)] sm:p-7"
    >
      {/* pin */}
      <span className="absolute right-5 top-5 flex h-7 w-7 items-center justify-center rounded-full bg-ink">
        <span className="h-2 w-2 rounded-full bg-paper" />
      </span>
      <span className="font-display text-sm font-bold tracking-widest text-muted">
        {step.num}
      </span>
      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">
        {step.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{step.desc}</p>
    </TiltCard>
  );
}

/* Carte dont l'apparition est pilotée par la position de scroll (réversible) */
function ScrollStepCard({
  step,
  progress,
}: {
  step: Step;
  progress: MotionValue<number>;
}) {
  const [s, e] = step.range;
  const opacity = useTransform(progress, [s, e], [0, 1]);
  const y = useTransform(progress, [s, e], [60, 0]);
  const scale = useTransform(progress, [s, e], [0.9, 1]);

  return (
    <motion.div
      style={{ left: step.pos.left, top: step.pos.top, opacity, y, scale }}
      className="absolute w-[42%] max-w-[26rem]"
    >
      <StepCard step={step} />
    </motion.div>
  );
}

export default function Process() {
  const desktopRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: desktopRef,
    offset: ["start 0.85", "end 0.6"],
  });

  // texte manuscrit de fin
  const endOpacity = useTransform(scrollYProgress, [0.85, 0.97], [0, 1]);
  const endScale = useTransform(scrollYProgress, [0.85, 0.97], [0.8, 1]);

  return (
    <section
      id="process"
      className="relative overflow-hidden bg-mist py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* En-tête */}
        <Reveal>
          <Pill>Comment je travaille</Pill>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.9rem]">
            Voici comment je donne vie à vos produits
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-lg text-muted">
            Un process clair en quatre étapes, de la première conversation
            jusqu&apos;aux fichiers prêts à coder.
          </p>
        </Reveal>

        {/* ---------- LAYOUT MOBILE / TABLETTE ---------- */}
        <div className="mt-14 lg:hidden">
          <ol className="relative flex flex-col gap-6 border-l-2 border-dashed border-ink/20 pl-6">
            {STEPS.map((step) => (
              <li key={step.num} className="relative">
                <span className="absolute -left-[1.95rem] top-6 h-3.5 w-3.5 rounded-full border-2 border-mist bg-ink" />
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                >
                  <StepCard step={step} />
                </motion.div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-center font-hand text-3xl text-ink">
            Prêt à être livré !
          </p>
        </div>

        {/* ---------- LAYOUT DESKTOP (quinconce + tracé au scroll) ---------- */}
        <div ref={desktopRef} className="relative mt-16 hidden h-[860px] lg:block">
          {/* tracé en pointillés qui se dessine au scroll */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* guide fantôme (toujours présent, très discret) */}
            <path
              d={ROUTE}
              fill="none"
              stroke="#0a0a0a"
              strokeOpacity="0.1"
              strokeWidth="1.4"
              strokeDasharray="1.4 1.8"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            {/* tracé qui se dessine (pathLength piloté par le scroll) */}
            <motion.path
              d={ROUTE}
              fill="none"
              stroke="#0a0a0a"
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>

          {/* texte manuscrit de fin */}
          <motion.div
            style={{ opacity: endOpacity, scale: endScale, rotate: -6 }}
            className="absolute bottom-0 right-[6%] z-10 origin-center"
          >
            <span className="font-hand text-4xl text-ink">
              Prêt à être livré !
            </span>
          </motion.div>

          {/* cartes pilotées par le scroll */}
          {STEPS.map((step) => (
            <ScrollStepCard
              key={step.num}
              step={step}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

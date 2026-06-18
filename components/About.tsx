"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Counter, Pill, Reveal, Sparkle } from "./shared";

const SKILLS = [
  "Recherche UX",
  "Wireframing",
  "Prototypage",
  "Design System",
  "UI Design",
  "Design mobile",
];

/* rotations / décalages des pastilles pour l'effet « cluster » */
const PILL_FX = [
  { r: -5, mt: 0 },
  { r: 3, mt: 8 },
  { r: -3, mt: 2 },
  { r: 5, mt: 12 },
  { r: -4, mt: 4 },
  { r: 2, mt: 10 },
];

/* ------------------------------------------------------------------ */
/*  Doodles décoratifs                                                 */
/* ------------------------------------------------------------------ */

function Sun({ className = "" }: { className?: string }) {
  const rays = Array.from({ length: 12 });
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {rays.map((_, i) => {
        const a = (i / rays.length) * Math.PI * 2;
        const r1 = 13 + (i % 2 === 0 ? 0 : 3);
        const r2 = 24 + (i % 2 === 0 ? 4 : 0);
        const round = (n: number) => Number(n.toFixed(2));
        return (
          <line
            key={i}
            x1={round(32 + Math.cos(a) * r1)}
            y1={round(32 + Math.sin(a) * r1)}
            x2={round(32 + Math.cos(a) * r2)}
            y2={round(32 + Math.sin(a) * r2)}
          />
        );
      })}
    </svg>
  );
}

function Glasses({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 70 28"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="19" cy="16" r="7.5" />
      <circle cx="44" cy="16" r="7.5" />
      <path d="M26.5 14c2.5-2.2 6.5-2.2 9 0" />
      <path d="M11.5 12c-2.5-3-5.5-4-8.5-3.5" />
      <path d="M51.5 12c2.5-4 5-6 8.5-6" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Cadre « photo » placeholder — rendu N&B plein (remplaçable)        */
/*    ➜ déposez la vraie image dans /public puis remplacez ce bloc     */
/*      par <Image src="/votre-photo.jpg" fill className="object-cover"/>*/
/* ------------------------------------------------------------------ */

function PhotoFrame({
  src,
  alt,
  scene = "work",
  sizes,
  className = "",
  caption,
  onDark = false,
}: {
  src?: string;
  alt?: string;
  scene?: "team" | "work";
  sizes?: string;
  className?: string;
  caption?: string;
  onDark?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl ${
        onDark ? "border border-white/15 shadow-2xl" : "border border-line"
      } ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt ?? ""}
          fill
          sizes={sizes ?? "(max-width: 1024px) 100vw, 45vw"}
          className="object-cover grayscale"
        />
      ) : (
      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`bg-${scene}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#bdbdbd" />
            <stop offset="1" stopColor="#7f7f7f" />
          </linearGradient>
          <radialGradient id={`vig-${scene}`} cx="0.5" cy="0.42" r="0.75">
            <stop offset="0.55" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity="0.35" />
          </radialGradient>
          <pattern
            id={`grain-${scene}`}
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="0.7" fill="#fff" opacity="0.06" />
            <circle cx="4" cy="4" r="0.7" fill="#000" opacity="0.06" />
          </pattern>
        </defs>

        <rect width="400" height="300" fill={`url(#bg-${scene})`} />

        {scene === "team" ? (
          /* groupe de personnes (silhouettes) */
          <g fill="#1f1f1f">
            <g opacity="0.9">
              <circle cx="120" cy="150" r="42" />
              <path d="M60 300c0-55 27-82 60-82s60 27 60 82Z" />
            </g>
            <g opacity="0.8">
              <circle cx="245" cy="135" r="38" />
              <path d="M190 300c0-50 25-74 55-74s55 24 55 74Z" />
            </g>
            <g opacity="0.7">
              <circle cx="330" cy="165" r="34" />
              <path d="M285 300c0-46 20-66 45-66s45 20 45 66Z" />
            </g>
          </g>
        ) : (
          /* scène atelier : figures + table + écran */
          <g fill="#1f1f1f">
            <rect
              x="60"
              y="205"
              width="280"
              height="14"
              rx="4"
              opacity="0.85"
            />
            <g opacity="0.85">
              <circle cx="130" cy="120" r="34" />
              <path d="M82 205c0-40 21-60 48-60s48 20 48 60Z" />
            </g>
            <g opacity="0.8">
              <circle cx="270" cy="128" r="32" />
              <path d="M226 205c0-37 19-56 44-56s44 19 44 56Z" />
            </g>
            {/* laptop */}
            <g opacity="0.95">
              <path d="M168 205l14-34h36l14 34Z" fill="#111" />
              <rect x="176" y="176" width="48" height="30" rx="2" fill="#2c2c2c" />
            </g>
          </g>
        )}

        <rect width="400" height="300" fill={`url(#grain-${scene})`} />
        <rect width="400" height="300" fill={`url(#vig-${scene})`} />
      </svg>
      )}

      {caption && (
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/35 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <rect x="3" y="6" width="18" height="14" rx="2" />
            <circle cx="12" cy="13" r="3.5" />
            <path d="M8 6l1.5-2h5L16 6" />
          </svg>
          {caption}
        </span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function About() {
  return (
    <section id="a-propos" className="bg-paper py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* ---------- Rangée du haut : texte + photo ---------- */}
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.92fr] lg:gap-14">
          {/* Texte */}
          <div className="relative">
            <Sparkle className="absolute -top-6 left-1 hidden h-5 w-5 text-ink lg:block" />
            <Glasses className="absolute right-0 top-12 hidden h-7 w-16 text-ink/70 lg:block" />

            <Reveal>
              <Pill>À propos</Pill>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 max-w-xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.9rem]">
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

          {/* Photo + doodle soleil */}
          <Reveal delay={0.15} className="relative">
            <Sun className="absolute -top-7 -left-7 z-10 h-16 w-16 text-ink" />
            <PhotoFrame
              src="/about-wireframes.jpg"
              alt="Wireframes d'un site web affichés sur un ordinateur portable"
              caption="Wireframes & interfaces"
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="aspect-[4/3] w-full"
            />
          </Reveal>
        </div>

        {/* ---------- Carte sombre ---------- */}
        <Reveal delay={0.1}>
          <div className="relative mt-8">
            {/* Carte noire : chiffre + pastilles + ondes (forme en « L ») */}
            <div className="relative overflow-hidden rounded-[2.5rem] bg-ink p-8 text-paper sm:p-10 lg:min-h-[25rem]">
              {/* ondes concentriques décoratives (haut-droite) */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 1000 460"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <g stroke="#ffffff" strokeOpacity="0.13" fill="none">
                  {Array.from({ length: 18 }).map((_, i) => (
                    <ellipse
                      key={i}
                      cx="710"
                      cy="150"
                      rx={26 + i * 34}
                      ry={34 + i * 26}
                      transform={`rotate(${-18 + i * 2} 710 150)`}
                    />
                  ))}
                </g>
              </svg>

              <div className="relative flex h-full flex-col justify-between gap-12 lg:max-w-[54%]">
                <div>
                  <p className="font-display text-7xl font-bold leading-none tracking-tight sm:text-8xl">
                    <Counter to={100} suffix="%" />
                  </p>
                  <p className="mt-4 text-lg text-white/60">
                    centré sur vos utilisateurs
                  </p>
                </div>

                {/* cluster de pastilles qui se chevauchent */}
                <motion.ul
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-60px" }}
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.07 } },
                  }}
                  className="flex max-w-md flex-wrap"
                >
                  {SKILLS.map((skill, i) => (
                    <motion.li
                      key={skill}
                      variants={{
                        hidden: { opacity: 0, scale: 0.8, y: 10 },
                        show: { opacity: 1, scale: 1, y: 0 },
                      }}
                      style={{
                        rotate: `${PILL_FX[i].r}deg`,
                        marginTop: PILL_FX[i].mt,
                        marginLeft: i === 0 ? 0 : -10,
                        zIndex: i,
                      }}
                      className="rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-semibold text-ink shadow-xl"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </motion.ul>

                {/* Photo (mobile/tablette) : à l'intérieur de la carte */}
                <div className="lg:hidden">
                  <PhotoFrame
                    src="/about-sketches.jpg"
                    alt="Croquis de wireframes d'application mobile sur papier"
                    onDark
                    caption="En atelier"
                    className="aspect-[5/4] w-full"
                  />
                </div>
              </div>
            </div>

            {/* Photo (desktop) : carte qui chevauche et déborde du coin bas-droit */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: 0.15,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="absolute -bottom-6 right-0 hidden h-[15rem] w-[46%] lg:block"
            >
              <PhotoFrame
                src="/about-sketches.jpg"
                alt="Croquis de wireframes d'application mobile sur papier"
                onDark
                caption="En atelier"
                sizes="46vw"
                className="h-full w-full shadow-[0_30px_70px_-20px_rgba(0,0,0,0.6)]"
              />
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

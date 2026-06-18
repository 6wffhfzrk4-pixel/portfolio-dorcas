/**
 * Placeholder de portrait, 100% SVG (aucun fichier requis pour builder).
 *
 *  ➜ POUR METTRE LA VRAIE PHOTO :
 *    1. Déposez l'image dans /public (ex. /public/dorcas-hero.jpg)
 *    2. Remplacez le bloc <svg> ci-dessous par :
 *         <Image src="/dorcas-hero.jpg" alt="Dorcas Sodokin" fill
 *                className="object-cover" />
 *       (import Image from "next/image")
 */
export default function Portrait({
  className = "",
  label = "Dorcas Sodokin",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-mist ${className}`}
    >
      <svg
        viewBox="0 0 400 500"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-label={label}
        role="img"
      >
        <defs>
          <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fafafa" />
            <stop offset="1" stopColor="#e8e8e8" />
          </linearGradient>
          <radialGradient id="pv" cx="0.5" cy="0.38" r="0.7">
            <stop offset="0" stopColor="#1a1a1a" />
            <stop offset="1" stopColor="#0a0a0a" />
          </radialGradient>
          <pattern
            id="dots"
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.1" fill="#0a0a0a" opacity="0.08" />
          </pattern>
        </defs>

        {/* Fond */}
        <rect width="400" height="500" fill="url(#pg)" />
        <rect width="400" height="500" fill="url(#dots)" />

        {/* Silhouette stylisée */}
        <g>
          {/* épaules */}
          <path
            d="M70 500 C 70 380 130 330 200 330 C 270 330 330 380 330 500 Z"
            fill="url(#pv)"
          />
          {/* tête */}
          <circle cx="200" cy="225" r="92" fill="url(#pv)" />
          {/* halo / coiffure */}
          <circle
            cx="200"
            cy="210"
            r="120"
            fill="none"
            stroke="#0a0a0a"
            strokeWidth="1.5"
            opacity="0.12"
          />
        </g>

        {/* Monogramme discret */}
        <text
          x="200"
          y="240"
          textAnchor="middle"
          fontFamily="var(--font-space-grotesk), sans-serif"
          fontSize="58"
          fontWeight="700"
          fill="#ffffff"
          opacity="0.95"
        >
          DS
        </text>
      </svg>
    </div>
  );
}

# Portfolio — Dorcas Sodokin

Portfolio personnel **one-page** de **Dorcas Sodokin**, Designer UX/UI basée à Cotonou.
Design premium 100 % monochrome (noir & blanc), en français, avec animations au scroll et effets 3D.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) (animations + tilt 3D)
- Polices `next/font/google` : Space Grotesk (titres), DM Sans (corps), Caveat (manuscrit)

## Démarrer en local

```bash
npm install
npm run dev      # http://localhost:3000
```

Autres scripts :

```bash
npm run build    # build de production
npm run start    # sert le build de production
npm run lint     # ESLint
```

## Structure

```
app/
  layout.tsx        # polices + métadonnées
  page.tsx          # assemble les sections
  globals.css       # thème (couleurs, polices, utilitaires)
components/
  Header.tsx        # nav sticky + menu burger
  Hero.tsx          # titre + portrait (tilt 3D)
  ToolsStrip.tsx    # bandeau d'outils (marquee)
  About.tsx         # à propos + compétences
  Process.tsx       # 4 étapes en quinconce + flèches pointillées
  Services.tsx      # 6 services (section sombre)
  Projects.tsx      # FESTIN, SURA + placeholders
  Testimonials.tsx  # carrousel de témoignages
  CtaFinal.tsx      # appel à l'action final
  Footer.tsx        # liens + contacts
  Portrait.tsx      # placeholder SVG du portrait
  shared.tsx        # primitives (Reveal, Pill, TiltCard, icônes…)
```

## À personnaliser avant la mise en ligne finale

1. **Photo de profil** : déposez la vraie photo dans `public/` (ex. `public/dorcas-hero.jpg`)
   puis suivez le commentaire en haut de `components/Portrait.tsx` pour la brancher avec `next/image`.
2. **Témoignages** : remplacez les textes placeholder dans `components/Testimonials.tsx`.
3. **Chiffres** : aucune statistique n'est inventée ; ajoutez-les si vous le souhaitez.

## Contact (déjà intégré au site)

- Téléphone : +229 0158726024
- WhatsApp : https://wa.me/2290142447744
- Email : dorcasgazelle98@gmail.com
- LinkedIn : https://www.linkedin.com/in/dorcas-sodokin-81a871357

## Déploiement sur Vercel

**Option A — via GitHub (recommandé)**

1. Créez un repo GitHub et poussez ce code.
2. Sur [vercel.com](https://vercel.com), « Add New… → Project », importez le repo
   (Next.js est détecté automatiquement), puis « Deploy ».

**Option B — via la CLI**

```bash
npm i -g vercel
vercel          # suivez la connexion, puis le déploiement
vercel --prod   # déploiement en production
```

import { Asterisk } from "./shared";

const NAV = [
  { label: "Accueil", href: "#accueil" },
  { label: "À propos", href: "#a-propos" },
  { label: "Process", href: "#process" },
  { label: "Services", href: "#services" },
  { label: "Projets", href: "#projets" },
];

const CONTACTS = [
  { label: "Téléphone", value: "+229 0158726024", href: "tel:+2290158726024" },
  {
    label: "WhatsApp",
    value: "+229 0142447744",
    href: "https://wa.me/2290142447744",
    external: true,
  },
  {
    label: "Email",
    value: "dorcasgazelle98@gmail.com",
    href: "mailto:dorcasgazelle98@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "Dorcas Sodokin",
    href: "https://www.linkedin.com/in/dorcas-sodokin-81a871357",
    external: true,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1.2fr]">
          {/* Marque */}
          <div>
            <a
              href="#accueil"
              className="flex items-center gap-2 font-display text-xl font-bold tracking-tight"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm text-paper">
                DS
              </span>
              Dorcas Sodokin
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Designer UX/UI à Cotonou. Je conçois des interfaces claires et
              des expériences digitales centrées sur vos utilisateurs.
            </p>
            <Asterisk className="mt-6 h-8 w-8 text-ink/20" />
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Navigation
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-ink transition-colors hover:text-muted"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Contact
            </p>
            <ul className="mt-5 flex flex-col gap-4">
              {CONTACTS.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group block"
                  >
                    <span className="text-xs text-muted">{c.label}</span>
                    <span className="block text-sm font-medium text-ink transition-colors group-hover:text-muted">
                      {c.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-7 text-sm text-muted sm:flex-row">
          <p>© {year} Dorcas Sodokin. Tous droits réservés.</p>
          <p>Conçu & codé avec soin.</p>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import type { Lang } from "@/data/site";

const footerLinks = {
  sr: [
    { href: "/jelovnik/", label: "Jelovnik" },
    { href: "/rezervacije/", label: "Rezervacije" },
    { href: "/porodicni-rucak/", label: "Porodični ručak" },
    { href: "/posna-hrana/", label: "Posna hrana" },
    { href: "/proslave/", label: "Proslave" },
    { href: "/slave/", label: "Slave i krštenja" },
    { href: "/blog/", label: "Boemske priče" },
    { href: "/en/", label: "English" },
  ],
  en: [
    { href: "/en/menu/", label: "Menu" },
    { href: "/en/reservations/", label: "Book a table" },
    { href: "/en/family-lunch/", label: "Family lunch" },
    { href: "/en/celebrations/", label: "Celebrations" },
    { href: "/", label: "Srpski" },
  ],
};

export default function Footer({ lang = "sr" }: { lang?: Lang }) {
  return (
    <footer className="border-t border-gold/20 bg-ink py-10 text-cream/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-lg text-gold-soft">Kuća Boema</p>
          <p className="text-sm">
            {lang === "en"
              ? "Restaurant and kafana · Hasanaginice 8a · Rakovica · Belgrade"
              : "Restoran i kafana · Hasanaginice 8a · Rakovica · Beograd"}
          </p>
          <nav className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-2 sm:justify-start">
            {footerLinks[lang].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-cream/70 underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold-soft"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-col items-center gap-2 sm:items-end">
          <a
            href="https://www.instagram.com/kucaboema/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gold-soft transition-colors hover:text-cream"
          >
            Instagram · @kucaboema
          </a>
          <p className="text-sm">
            © {new Date().getFullYear()} Kuća Boema.{" "}
            {lang === "en" ? "All rights reserved." : "Sva prava zadržana."}
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { langPair } from "@/data/pages";

const links = [
  { href: "/#specijalitet", label: "Specijalitet" },
  { href: "/#o-nama", label: "O nama" },
  { href: "/jelovnik/", label: "Jelovnik" },
  { href: "/#galerija", label: "Galerija" },
  { href: "/#poseta", label: "Posetite nas" },
  { href: "/#kontakt", label: "Kontakt" },
];

const linksEn = [
  { href: "/en/", label: "Home" },
  { href: "/en/menu/", label: "Menu" },
  { href: "/en/family-lunch/", label: "Family lunch" },
  { href: "/en/celebrations/", label: "Celebrations" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Dugme za jezik: vodi na istu stranu na drugom jeziku ako postoji
  // (src/data/pages.ts), inače na početnu tog jezika.
  const pathname = usePathname() || "/";
  const path = pathname.endsWith("/") ? pathname : pathname + "/";
  const isEn = path.startsWith("/en/");
  const pair = langPair(path);
  const lang = isEn
    ? { label: "SR", title: "Srpski", href: pair?.sr ?? "/" }
    : { label: "EN", title: "English", href: pair?.en ?? "/en/" };

  // Na engleskim stranama i linkovi u meniju su na engleskom.
  const navLinks = isEn ? linksEn : links;
  const reserve = isEn
    ? { href: "/en/reservations/", label: "Book a table" }
    : { href: "/rezervacije/", label: "Rezervacije" };

  return (
    <header className="sticky top-0 z-50 border-b border-gold/30 bg-wine-dark/95 text-cream backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href={isEn ? "/en/" : "/#vrh"} className="flex items-center gap-3 leading-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo/kucica.png"
            alt=""
            aria-hidden="true"
            className="h-9 w-9 rounded-sm"
          />
          <span className="flex flex-col">
            <span className="font-display text-xl tracking-wide text-gold-soft">
              Kuća Boema
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-cream/70">
              Rakovica · Beograd
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-sm tracking-wide text-cream/90 transition-colors hover:text-gold-soft"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={reserve.href}
              className="rounded-full border border-gold px-4 py-1.5 text-sm font-medium text-gold-soft transition-colors hover:bg-gold hover:text-wine-dark"
            >
              {reserve.label}
            </Link>
          </li>
        </ul>

        {/* Jezik + mobilni meni */}
        <div className="flex items-center gap-4 md:ml-6">
          <Link
            href={lang.href}
            title={lang.title}
            aria-label={lang.title}
            className="rounded-full border border-gold/70 px-3 py-1 text-xs font-medium tracking-widest text-gold-soft transition-colors hover:bg-gold hover:text-wine-dark"
          >
            {lang.label}
          </Link>
        <button
          type="button"
          aria-label="Meni"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden"
        >
          <div className="space-y-1.5">
            <span className="block h-0.5 w-6 bg-cream" />
            <span className="block h-0.5 w-6 bg-cream" />
            <span className="block h-0.5 w-6 bg-cream" />
          </div>
        </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul className="space-y-1 border-t border-gold/20 px-5 pb-4 pt-2 md:hidden">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-cream/90 transition-colors hover:text-gold-soft"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={reserve.href}
              onClick={() => setOpen(false)}
              className="mt-2 inline-block rounded-full border border-gold px-4 py-2 text-sm font-medium text-gold-soft"
            >
              {reserve.label}
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}

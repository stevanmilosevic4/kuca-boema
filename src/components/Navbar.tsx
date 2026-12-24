"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/#specijalitet", label: "Specijalitet" },
  { href: "/#o-nama", label: "O nama" },
  { href: "/jelovnik/", label: "Jelovnik" },
  { href: "/#galerija", label: "Galerija" },
  { href: "/#poseta", label: "Posetite nas" },
  { href: "/#kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Dugme za jezik: na srpskim stranama vodi na engleski, i obrnuto.
  // Jelovnik ima svoju englesku verziju, ostale strane idu na /en/.
  const pathname = usePathname() || "/";
  const isEn = pathname.startsWith("/en");
  const lang = isEn
    ? {
        label: "SR",
        title: "Srpski",
        href: pathname.startsWith("/en/menu") ? "/jelovnik/" : "/",
      }
    : {
        label: "EN",
        title: "English",
        href: pathname.startsWith("/jelovnik") ? "/en/menu/" : "/en/",
      };

  return (
    <header className="sticky top-0 z-50 border-b border-gold/30 bg-wine-dark/95 text-cream backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/#vrh" className="flex items-center gap-3 leading-none">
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
          {links.map((l) => (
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
              href="/rezervacije/"
              className="rounded-full border border-gold px-4 py-1.5 text-sm font-medium text-gold-soft transition-colors hover:bg-gold hover:text-wine-dark"
            >
              Rezervacije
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
          {links.map((l) => (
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
              href="/rezervacije/"
              onClick={() => setOpen(false)}
              className="mt-2 inline-block rounded-full border border-gold px-4 py-2 text-sm font-medium text-gold-soft"
            >
              Rezervacije
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}

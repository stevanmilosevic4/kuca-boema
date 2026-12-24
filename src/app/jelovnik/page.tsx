import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MenuList from "@/components/MenuList";
import FastingBox from "@/components/FastingBox";
import { MENU_CHECKED } from "@/data/menu";
import { menuSchema, menuSections } from "@/data/menu-view";
import { facts, site } from "@/data/site";
import { pageAlternates } from "@/data/pages";

// Ljudi traže "jelovnik rakovica": naslov ima Jelovnik, Rakovicu i cene.
export const metadata: Metadata = {
  alternates: pageAlternates("/jelovnik/"),
  title: { absolute: "Jelovnik i cene — Kuća Boema, restoran u Rakovici" },
  description:
    "Jelovnik sa cenama restorana Kuća Boema u Rakovici: praseće bajadere bez kostiju, roštilj, gotova jela, posna jela, salate, dezerti i pića.",
};

const sections = menuSections("sr");
const schema = menuSchema("sr");

export default function JelovnikPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Navbar />
      <main className="flex-1 bg-wine-dark py-16 text-cream">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold-soft">
              Restoran domaće kuhinje · Rakovica
            </p>
            <h1 className="font-display text-4xl text-cream sm:text-5xl">
              Jelovnik i cene
            </h1>
            <div className="mx-auto my-6 h-px w-40 bg-gold/60" />
            <p className="mx-auto max-w-xl text-cream/75">
              Srpska kuhinja kakva se pamti: pečenje, roštilj, gotova jela,
              domaća rakija i vinska karta. Sve cene su u dinarima (RSD), sa
              PDV-om.
            </p>
            <p className="mx-auto mt-3 max-w-xl text-cream/75">
              Praseće bajadere su vruće {facts.sr.roastHot}:{" "}
              {facts.sr.roastPrice}. {facts.sr.takeaway} Telefon:{" "}
              <a href={`tel:${site.phone.tel}`} className="text-gold-soft underline underline-offset-4">
                {site.phone.display}
              </a>
              .
            </p>
            <p className="mt-4 text-sm text-cream/55">
              Cene proverene: <time dateTime={MENU_CHECKED.iso}>{MENU_CHECKED.sr}</time>
            </p>
          </div>

          <FastingBox lang="sr" />

          {/* brzi skok po kategorijama */}
          <nav aria-label="Kategorije jelovnika" className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2">
            {sections.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="rounded-full border border-gold/40 px-3 py-1 text-sm text-cream/80 transition-colors hover:bg-gold hover:text-wine-dark"
              >
                {c.title}
              </a>
            ))}
          </nav>

          <MenuList sections={sections} lang="sr" />

          <div className="mt-16 text-center">
            <Link
              href="/rezervacije/"
              className="inline-block rounded-full bg-gold px-8 py-3 font-medium text-wine-dark transition-transform hover:scale-105"
            >
              Rezervišite sto
            </Link>
            <p className="mt-6 text-cream/70">
              Dolazite sa porodicom?{" "}
              <Link href="/porodicni-rucak/" className="underline decoration-gold/50 underline-offset-4 hover:text-gold-soft">
                Porodični ručak
              </Link>{" "}
              ·{" "}
              <Link href="/posna-hrana/" className="underline decoration-gold/50 underline-offset-4 hover:text-gold-soft">
                Posna hrana
              </Link>{" "}
              ·{" "}
              <Link href="/proslave/" className="underline decoration-gold/50 underline-offset-4 hover:text-gold-soft">
                Proslave
              </Link>
            </p>
            <p className="mt-6">
              <Link
                href="/"
                className="text-cream/70 underline decoration-gold/50 underline-offset-4 hover:text-gold-soft"
              >
                ← Nazad na početnu
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

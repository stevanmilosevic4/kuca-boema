import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { TagBadge } from "@/components/MenuList";
import { dishesWithTag } from "@/data/menu-view";
import { MENU_CHECKED } from "@/data/menu";
import { facts, site } from "@/data/site";
import { pageAlternates } from "@/data/pages";

// Primarna ključna reč: "posna hrana Rakovica" / "posna jela restoran".
// Odgovor je na vrhu, pa cene iz jelovnika. Istorija posta je na blogu.
export const metadata: Metadata = {
  alternates: pageAlternates("/posna-hrana/"),
  title: "Posna hrana u Rakovici: posna pita, uštipci, lignje",
  description:
    "Posna jela u Kući Boema u Rakovici: posna pita sa pečurkama (preporuka kuće) i sa krompirom, posni uštipci sa ajvarom ili džemom, lignje na žaru i riba.",
};

const h2 = "mt-10 font-display text-2xl text-wine";
const p = "mt-3 text-ink-soft leading-relaxed";
const link = "text-wine underline decoration-gold underline-offset-4 hover:text-gold";

export default function PosnaHranaPage() {
  const posno = dishesWithTag("posno", "sr");
  const riba = dishesWithTag("riba", "sr");
  return (
    <PageShell>
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">
        Kuća Boema · Rakovica
      </p>
      <h1 className="font-display text-4xl text-wine sm:text-5xl">
        Posna hrana u Kući Boema
      </h1>
      <div className="rule-gold my-6 max-w-xs" />

      <p className="text-lg text-ink-soft leading-relaxed">
        Da, imamo posna jela. Preporuka kuće je posna pita sa pečurkama. Tu su
        i posna pita sa krompirom, posni uštipci sa ajvarom ili džemom i lignje
        na žaru. U dane kada je riba dozvoljena, imamo i ribu.
      </p>

      <h2 className={h2}>Posna jela i cene</h2>
      <ul className="mt-4 divide-y divide-gold/20 rounded-sm border border-gold/30 bg-cream">
        {posno.map((d) => (
          <li key={d.name} className="flex items-baseline gap-3 px-4 py-3">
            <div className="min-w-0">
              <p className="text-wine">
                <Link href={`/jelovnik/#${d.anchor}`} className="hover:text-gold">
                  {d.name}
                </Link>
              </p>
              {d.tags?.includes("preporuka") && (
                <p className="mt-1">
                  <TagBadge tag="preporuka" lang="sr" />
                </p>
              )}
              {d.note && <p className="text-sm text-ink-soft">{d.note}</p>}
            </div>
            {d.price && (
              <>
                <span className="mx-1 flex-1 border-b border-dotted border-gold/40" />
                <span className="whitespace-nowrap font-medium text-wine">{d.price}</span>
              </>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-ink-soft">
        Cene su u dinarima, iz{" "}
        <Link href="/jelovnik/" className={link}>
          jelovnika
        </Link>{" "}
        (proverene {MENU_CHECKED.sr}). Za cenu posne pite pozovite{" "}
        <a href={`tel:${site.phone.tel}`} className={link}>
          {site.phone.display}
        </a>
        .
      </p>

      <h2 className={h2}>Riba, za dane kada je dozvoljena</h2>
      <ul className="mt-4 divide-y divide-gold/20 rounded-sm border border-gold/30 bg-cream">
        {riba.map((d) => (
          <li key={d.name} className="flex items-baseline gap-3 px-4 py-3">
            <Link href={`/jelovnik/#${d.anchor}`} className="text-wine hover:text-gold">
              {d.name}
            </Link>
            <span className="mx-1 flex-1 border-b border-dotted border-gold/40" />
            <span className="whitespace-nowrap font-medium text-wine">{d.price}</span>
          </li>
        ))}
      </ul>

      <h2 className={h2}>Dobro je znati</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-soft marker:text-gold">
        <li>U posnu pitu ide ulje. Birajte je za dane kada je ulje dozvoljeno.</li>
        <li>Riba nije za svaki posni dan, samo za one kada je riba dozvoljena.</li>
        <li>Uštipci su posni samo uz ajvar ili džem. Kajmak, sir i eurokrem nisu posni.</li>
        <li>{facts.sr.takeaway}</li>
      </ul>

      <h2 className={h2}>Slava u post?</h2>
      <p className={p}>
        Za posnu slavu meni dogovaramo zajedno. Pogledajte{" "}
        <Link href="/slave/" className={link}>
          slave i krštenja
        </Link>{" "}
        ili{" "}
        <Link href="/rezervacije/" className={link}>
          rezervišite sto
        </Link>
        . Malo istorije i pravila posta pročitajte u priči{" "}
        <Link href="/blog/post-i-posna-pita/" className={link}>
          Post i posna pita
        </Link>
        .
      </p>

      <div className="mt-10">
        <Link
          href="/rezervacije/"
          className="inline-block rounded-full bg-gold px-8 py-3 font-medium text-wine-dark transition-transform hover:scale-105"
        >
          Rezervišite sto
        </Link>
      </div>
    </PageShell>
  );
}

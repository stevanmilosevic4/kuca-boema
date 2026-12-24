import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { pageAlternates } from "@/data/pages";
import { facts } from "@/data/site";

// Primarna ključna reč: "restoran za slavu Beograd"
export const metadata: Metadata = {
  alternates: pageAlternates("/slave/"),
  title: "Restoran za slavu Beograd",
  description:
    "Restoran za slavu u Rakovici, Beograd: do 80 gostiju, sarma, praseće bajadere bez kostiju i posna trpeza po dogovoru. Pozovite za cenu.",
};

export default function SlavePage() {
  return (
    <PageShell>
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">
        Kuća Boema · Rakovica
      </p>
      <h1 className="font-display text-4xl text-wine sm:text-5xl">
        Restoran za slavu u Beogradu
      </h1>
      <div className="rule-gold my-6 max-w-xs" />

      <p className="mb-4 text-ink-soft leading-relaxed">
        Slava je najlepši dan u godini — a najveći posao u kući. Prepustite
        trpezu nama: Kuća Boema u Rakovici je restoran za slavu u kojem se
        gosti osećaju kao za domaćim stolom, a domaćin stigne da sedne i
        nazdravi.
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Slavska trpeza po dogovoru
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Meni slažemo zajedno sa vama: sarma, praseće i jagnjeće pečenje,
        domaće čorbe, pite i salate. Naš specijalitet su praseće bajadere,
        pečenje bez kostiju.
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Posna slavska trpeza
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Pada li vam slava u post, spremamo posnu trpezu po dogovoru. Posna
        jela koja imamo:
      </p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-soft marker:text-gold">
        <li>posna pita sa pečurkama (preporuka kuće)</li>
        <li>posna pita sa krompirom</li>
        <li>posni uštipci sa ajvarom ili džemom</li>
        <li>lignje na žaru</li>
        <li>prebranac</li>
        <li>pečurke na žaru i grilovano povrće</li>
        <li>salate bez sira i pavlake</li>
        <li>riba, za dane kada je riba dozvoljena</li>
      </ul>
      <p className="mt-3 text-ink-soft leading-relaxed">
        U pitu ide ulje, pa je birajte za dane kada je ulje dozvoljeno. Više
        na strani{" "}
        <Link
          href="/posna-hrana/"
          className="text-wine underline decoration-gold underline-offset-4 hover:text-gold"
        >
          posna hrana
        </Link>
        .
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Restoran za krštenje i porodična okupljanja
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Pored slava, ugostili smo mnoga krštenja, rođendane i porodične
        ručkove. {facts.sr.capacity} {facts.sr.tables} Proslava može biti i
        zatvorena, samo za vaše društvo, do 80 gostiju. Petkom je živa muzika
        uračunata u cenu. Cenu dogovaramo zajedno, pa nas pozovite.
      </p>

      <div className="mt-10">
        <Link
          href="/rezervacije/"
          className="inline-block rounded-full bg-gold px-8 py-3 font-medium text-wine-dark transition-transform hover:scale-105"
        >
          Rezervišite termin online
        </Link>
      </div>
      <p className="mt-4 text-sm text-ink-soft">
        Za više od 15 osoba meni dogovaramo telefonom:{" "}
        <a
          href="tel:+381605009551"
          className="text-wine underline decoration-gold underline-offset-4"
        >
          060 500 9551
        </a>
      </p>

      <p className="mt-8 text-ink-soft">
        Pogledajte i{" "}
        <Link
          href="/proslave/"
          className="text-wine underline decoration-gold underline-offset-4 hover:text-gold"
        >
          ponudu za proslave
        </Link>{" "}
        ili{" "}
        <Link
          href="/jelovnik/"
          className="text-wine underline decoration-gold underline-offset-4 hover:text-gold"
        >
          kompletan jelovnik
        </Link>
        .
      </p>
    </PageShell>
  );
}

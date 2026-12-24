import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ReservationForm from "@/components/ReservationForm";
import GoodToKnow from "@/components/GoodToKnow";
import { pageAlternates } from "@/data/pages";
import { facts } from "@/data/site";

export const metadata: Metadata = {
  alternates: pageAlternates("/rezervacije/"),
  title: "Rezervacija stola online",
  description:
    "Rezervišite sto u Kući Boema u Rakovici online, za minut. Potvrdu dobijate porukom ili pozivom. Utorak–subota 09–23h, nedelja 10–20h.",
};

export default function RezervacijePage() {
  return (
    <PageShell>
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">
        Kuća Boema · Rakovica
      </p>
      <h1 className="font-display text-4xl text-wine sm:text-5xl">
        Rezervišite svoj sto
      </h1>
      <div className="rule-gold my-6 max-w-xs" />

      <p className="mb-4 text-ink-soft leading-relaxed">
        Rezervacija stola u restoranu Kuća Boema traje minut — popunite formu
        ispod i recite nam za koliko osoba i kada dolazite.
        Vikendom i za veče uz živu muziku preporučujemo rezervaciju bar dan
        ranije.
      </p>

      <GoodToKnow lang="sr" />

      <div className="my-8">
        <ReservationForm />
      </div>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Radno vreme i adresa
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        {facts.sr.hours}
        <br />
        {facts.sr.address}.
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Naručivanje za poneti
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Dostavu nemamo, ali sva jela, pa i pečenje na kilo, možete naručiti
        unapred i pokupiti spremno u dogovoreno vreme.
      </p>

      <p className="mt-8 text-ink-soft">
        Dolazite sa porodicom? Pogledajte{" "}
        <Link
          href="/porodicni-rucak/"
          className="text-wine underline decoration-gold underline-offset-4 hover:text-gold"
        >
          porodični ručak
        </Link>
        . Planirate veće društvo?{" "}
        <Link
          href="/proslave/"
          className="text-wine underline decoration-gold underline-offset-4 hover:text-gold"
        >
          Pogledajte našu ponudu za proslave
        </Link>{" "}
        ili se vratite na{" "}
        <Link
          href="/"
          className="text-wine underline decoration-gold underline-offset-4 hover:text-gold"
        >
          početnu stranu
        </Link>
        .
      </p>
    </PageShell>
  );
}

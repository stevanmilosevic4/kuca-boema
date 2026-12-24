import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

// Primarna ključna reč: "kafana za proslave Beograd"
export const metadata: Metadata = {
  alternates: { canonical: "/proslave/" },
  title: "Restoran i kafana za proslave, Beograd",
  description:
    "Restoran i kafana za proslave u Beogradu — rođendani, krštenja i porodična slavlja u Kući Boema u Rakovici. Domaća kuhinja i živa muzika. Rezervišite online.",
};

export default function ProslavePage() {
  return (
    <PageShell>
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">
        Kuća Boema · Rakovica
      </p>
      <h1 className="font-display text-4xl text-wine sm:text-5xl">
        Kafana za proslave u Beogradu
      </h1>
      <div className="rule-gold my-6 max-w-xs" />

      <p className="mb-4 text-ink-soft leading-relaxed">
        Tražite kafanu za proslavu u Beogradu? Kuća Boema u Rakovici je pravo
        mesto za okupljanja koja se pamte — topla boemska atmosfera, domaća
        kuhinja i naše čuveno praseće pečenje bez kostiju na stolu.
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Kafana za rođendan, krštenje i porodičnu slavu
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Organizujemo rođendane, krštenja i sva porodična okupljanja — pravi smo
        restoran za veliko društvo. Meni pravimo po dogovoru — od predjela i
        čorbi do pečenja i domaćih dezerata, po principu „kao kod kuće, samo
        bez posla u kuhinji“.
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Živa muzika za vaše veče
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Uz tamburaše i starogradske pesme, svaka proslava u našoj kafani dobije
        onaj pravi boemski štimung zbog kojeg se gosti vraćaju.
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
        Za manja društva —{" "}
        <Link
          href="/rezervacije/"
          className="text-wine underline decoration-gold underline-offset-4 hover:text-gold"
        >
          rezervišite sto
        </Link>{" "}
        ili pogledajte{" "}
        <Link
          href="/jelovnik/"
          className="text-wine underline decoration-gold underline-offset-4 hover:text-gold"
        >
          jelovnik
        </Link>
        .
      </p>
    </PageShell>
  );
}

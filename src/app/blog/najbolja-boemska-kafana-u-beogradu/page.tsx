import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

// Primarna ključna reč: "najbolja boemska kafana u Beogradu"
export const metadata: Metadata = {
  alternates: { canonical: "/blog/najbolja-boemska-kafana-u-beogradu/" },
  title: "Najbolja boemska kafana u Beogradu",
  description:
    "Šta čini pravu boemsku kafanu? Domaća kuhinja, tambura četvrtkom i domaćinski red. Kuća Boema u Rakovici i njene praseće bajadere bez kostiju.",
};

export default function Post() {
  return (
    <PageShell>
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">
        Boemske priče
      </p>
      <h1 className="font-display text-4xl text-wine sm:text-5xl">
        Najbolja boemska kafana u Beogradu — šta je čini pravom?
      </h1>
      <div className="rule-gold my-6 max-w-xs" />

      <p className="mb-4 text-ink-soft leading-relaxed">
        Kad neko pita gde je najbolja boemska kafana u Beogradu, odgovor se ne
        meri zvezdicama, već osećajem: da li vas dočekaju kao svog, da li
        miriše pečenje, i da li se pesma zapeva sama od sebe. Upravo takvu
        kafanu smo pokušali da napravimo u Rakovici, a da li smo uspeli,
        najbolje znaju gosti.
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Tri stvari po kojima se prava boemska kafana poznaje
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Prva je trpeza: domaća, poštena, bez mudrovanja. Kajmak koji se maže
        preko cele pogače, čorba koja krčka od jutra, pečenje koje se topi.
        Druga je muzika — ne zvučnik u ćošku, nego tambura koja priđe stolu.
        Treća, najvažnija: domaćinski red. Gost se ne požuruje, konobar se ne
        traži pogledom, a račun nikad ne pokvari veče.
      </p>
      <p className="mt-3 text-ink-soft leading-relaxed">
        U Kući Boema sto se ne žuri, rakija je domaća — šljiva, kajsija, dunja,
        medovača — a vinska karta ume da iznenadi: od Prokupca do Tamnjanike.
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Ritual koji nas izdvaja: bajadere oko 15h
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Svaka kafana ima nešto svoje. Naše je pečenje bez kostiju — praseće
        bajadere, koje oko 15h, svakog dana osim ponedeljka, izlaze vruće iz
        peći. Prase se
        prvo otkosti, pa peče, pa se seče na uredne komade koji se jedu bez
        ikakve borbe. Stalni gosti već znaju: ko dođe oko tri, jede ga vrućeg.
      </p>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Četvrtkom od 19h stižu tamburaši sa starogradskim pesmama, a petkom od 20h živa muzika uz klavijature, pevača i pevačicu, pa se od
        kasnog ručka lako stigne do večeri koja se pamti.
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Boemska kafana — ali pre svega restoran za celu porodicu
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Boemi jesu u imenu, ali kod nas se pre svega jede: porodični ručkovi
        nedeljom, slave i krštenja u delu sale samo za vaše društvo, bašta kad
        je lepo vreme. Ispred kafane ima mesta za 6–7 automobila, a u okolini dosta javnog
        parkinga, i preko puta. Radimo od utorka do
        subote 09–23h, nedeljom 10–20h; ponedeljkom smo zatvoreni.
      </p>

      <p className="mt-8 text-ink-soft leading-relaxed">
        Uverite se sami zašto gosti kažu da smo najbolja boemska kafana u
        Beogradu — Hasanaginice 8a, Rakovica.
      </p>
      <p className="mt-6 text-ink-soft">
        Pogledajte{" "}
        <Link
          href="/jelovnik/"
          className="text-wine underline decoration-gold underline-offset-4 hover:text-gold"
        >
          kompletan jelovnik
        </Link>{" "}
        ili{" "}
        <Link
          href="/rezervacije/"
          className="text-wine underline decoration-gold underline-offset-4 hover:text-gold"
        >
          rezervišite sto
        </Link>
        .
      </p>
    </PageShell>
  );
}

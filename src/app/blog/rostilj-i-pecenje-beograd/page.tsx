import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

// Primarna ključna reč: "restoran roštilj i pečenje"
export const metadata: Metadata = {
  alternates: { canonical: "/blog/rostilj-i-pecenje-beograd/" },
  title: "Restoran za roštilj i pečenje u Beogradu",
  description:
    "Roštilj i pečenje u Rakovici: ćevapi i pljeskavica 300 g po 1.190 din, praseće bajadere bez kostiju 4.400 din/kg, vruće oko 15h. Ponedeljkom ne radimo.",
};

export default function Post() {
  return (
    <PageShell>
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">
        Boemske priče
      </p>
      <h1 className="font-display text-4xl text-wine sm:text-5xl">
        Restoran za roštilj i pečenje — gde meso ima ukus kao nekad
      </h1>
      <div className="rule-gold my-6 max-w-xs" />

      <p className="mb-4 text-ink-soft leading-relaxed">
        Dobar restoran za roštilj i pečenje poznaje se po mirisu pre nego što
        uđete. U Kući Boema u Rakovici pečenje se polako vrti na ražnju, a
        roštilj cvrči na pravom žaru — bez prečica i bez žurbe. Vatra, meso i
        strpljenje: to je ceo recept, a upravo zato ga je tako teško naći.
      </p>
      <p className="mb-4 text-ink-soft leading-relaxed">
        Kod nas se žar loži svakog jutra, a peć ne staje do večeri. Ponedeljkom
        odmaramo — i mi, i peć, i ražanj.
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Šta izlazi sa našeg žara
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Roštilj je kod nas ozbiljna disciplina: ćevapi i ćevapi na kajmaku,
        pljeskavica i gurmanska pljeskavica, boemski ražnjić, dimljene
        kobasice, rolovana vešalica, pa mešano meso za celo društvo. Sve na
        žaru, sve u trenutku kad naručite. Uz to lepinja ili domaći hleb,
        kajmak i salate — od šopske do kiselog kupusa zimi.
      </p>
      <ul className="mt-4 divide-y divide-gold/20 rounded-sm border border-gold/30 bg-cream text-ink-soft">
        <li className="flex justify-between gap-4 px-4 py-2">
          <span>Ćevapi, 300 g</span>
          <span className="font-medium text-wine">1.190 din</span>
        </li>
        <li className="flex justify-between gap-4 px-4 py-2">
          <span>Pljeskavica, 300 g</span>
          <span className="font-medium text-wine">1.190 din</span>
        </li>
        <li className="flex justify-between gap-4 px-4 py-2">
          <span>Ćevapi na kajmaku, 350 g</span>
          <span className="font-medium text-wine">1.290 din</span>
        </li>
        <li className="flex justify-between gap-4 px-4 py-2">
          <span>Pljeskavica na kajmaku, 350 g</span>
          <span className="font-medium text-wine">1.290 din</span>
        </li>
      </ul>
      <p className="mt-3 text-ink-soft leading-relaxed">
        A pečenje je priča za sebe. Praseće bajadere — prase koje se prvo
        otkosti, pa peče — vruće su oko 15h, svakog dana osim ponedeljka. Kilogram
        je 4.400 dinara, bez kostiju (100 g = 440 dinara). Tu su i jagnjeće pečenje i teletina ispod sača, mekana da se
        seče viljuškom.
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Za porodični ručak i za veliko društvo
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Roštilj i pečenje su jela koja se dele — zato su nam stolovi široki, a
        porcije domaćinske. Nedeljom se kod nas smenjuju porodični ručkovi, a
        za rođendane, slave i proslave odvojimo deo sale i složimo meni po
        dogovoru. Kad je lepo vreme, sedi se u bašti. Ispred kafane ima mesta
        za 6–7 automobila, a u okolini dosta javnog parkinga, i preko puta.
        Više o tome na strani{" "}
        <Link
          href="/porodicni-rucak/"
          className="text-wine underline decoration-gold underline-offset-4 hover:text-gold"
        >
          porodični ručak
        </Link>
        .
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Roštilj i pečenje za poneti
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Dostavu nemamo, ali sve sa žara i iz peći možete naručiti za poneti —
        pozovite unapred na 060 500 9551 i sačekaće vas spakovano, toplo i na
        vreme. Pečenje ide i na kilo, pa mnogi kod nas poručuju trpezu za
        slavlja kod kuće.
      </p>

      <p className="mt-8 text-ink-soft leading-relaxed">
        Radimo od utorka do subote 09–23h i nedeljom 10–20h — dođite u
        Hasanaginice 8a i uverite se zašto se za dobrim roštiljem i pečenjem ne
        ide u centar, nego u Rakovicu.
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

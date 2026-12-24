import Link from "next/link";
import { menuHighlights } from "@/data/menu";
import MenuList from "./MenuList";

const sections = menuHighlights.map((c) => ({
  id: c.id,
  title: c.title,
  items: c.items,
}));

// Sekcija na početnoj prikazuje izbor iz ponude;
// kompletan jelovnik (sva jela i pića) je na /jelovnik.
export default function Menu() {
  return (
    <section id="meni" className="bg-wine-dark py-24 text-cream">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold-soft">
            Ponuda kuće
          </p>
          <h2 className="font-display text-4xl text-cream sm:text-5xl">
            Iz jelovnika
          </h2>
          <div className="mx-auto my-6 h-px w-40 bg-gold/60" />
          <p className="mx-auto max-w-xl text-cream/70">
            Sve cene su izražene u dinarima (RSD), sa PDV-om. Ovo je samo izbor
            — kompletnu ponudu jela i pića pogledajte u jelovniku.
          </p>
        </div>

        <MenuList sections={sections} lang="sr" headingLevel={3} />

        <div className="mt-14 text-center">
          <Link
            href="/jelovnik/"
            className="inline-block rounded-full bg-gold px-8 py-3 font-medium text-wine-dark transition-transform hover:scale-105"
          >
            Kompletan jelovnik
          </Link>
          <p className="mt-5 text-cream/70">
            <Link href="/jelovnik/#posna-jela" className="underline decoration-gold/50 underline-offset-4 hover:text-gold-soft">
              Posna jela
            </Link>{" "}
            ·{" "}
            <Link href="/porodicni-rucak/" className="underline decoration-gold/50 underline-offset-4 hover:text-gold-soft">
              Porodični ručak
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

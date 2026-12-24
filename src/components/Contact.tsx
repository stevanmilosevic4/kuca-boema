import Link from "next/link";

/*
  Kontakt. Rezervacije idu isključivo preko online forme (/rezervacije/) —
  telefon je samo za poručivanje za poneti i dogovor o većim proslavama.
*/

export default function Contact() {
  return (
    <section id="kontakt" className="bg-wine-dark py-24 text-cream">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold-soft">
          Kontakt
        </p>
        <h2 className="font-display text-4xl text-cream sm:text-5xl">
          Rezervišite svoj sto
        </h2>
        <div className="mx-auto my-6 h-px w-40 bg-gold/60" />
        <p className="mx-auto max-w-xl text-cream/75">
          Popunite kratku formu i recite nam kada dolazite i koliko vas je.
          Za vikend i veče uz muziku rezervišite na vreme.
        </p>

        <Link
          href="/rezervacije/"
          className="mt-8 inline-block rounded-full bg-gold px-8 py-3 font-medium text-wine-dark transition-transform hover:scale-105"
        >
          Rezervišite online
        </Link>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <a
            href="tel:+381605009551"
            className="rounded-sm border border-gold/30 bg-cream/5 p-6 transition-colors hover:bg-cream/10"
          >
            <p className="text-sm uppercase tracking-widest text-gold-soft">
              Za poneti i veće proslave
            </p>
            <p className="mt-2 text-cream">060 500 9551</p>
          </a>
          <a
            href="tel:+381113592765"
            className="rounded-sm border border-gold/30 bg-cream/5 p-6 transition-colors hover:bg-cream/10"
          >
            <p className="text-sm uppercase tracking-widest text-gold-soft">
              Fiksni
            </p>
            <p className="mt-2 text-cream">011 / 359 2765</p>
          </a>
          <a
            href="https://www.instagram.com/kucaboema/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm border border-gold/30 bg-cream/5 p-6 transition-colors hover:bg-cream/10"
          >
            <p className="text-sm uppercase tracking-widest text-gold-soft">
              Instagram
            </p>
            <p className="mt-2 text-cream">@kucaboema</p>
          </a>
          <a
            href="mailto:office@kucaboema.rs"
            className="rounded-sm border border-gold/30 bg-cream/5 p-6 transition-colors hover:bg-cream/10"
          >
            <p className="text-sm uppercase tracking-widest text-gold-soft">
              Email
            </p>
            <p className="mt-2 text-cream">office@kucaboema.rs</p>
          </a>
        </div>
      </div>
    </section>
  );
}

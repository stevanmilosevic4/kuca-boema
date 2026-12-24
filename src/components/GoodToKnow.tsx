import { facts, type Lang } from "@/data/site";

// "Dobro je znati" uz formu za rezervaciju.
export default function GoodToKnow({ lang = "sr" }: { lang?: Lang }) {
  const f = facts[lang];
  const items =
    lang === "en"
      ? [
          f.confirmation,
          "Want a quieter table or a high chair, or coming with your dog? Write it in the note.",
          `Praseće bajadere (boneless roast pork) are hot ${f.roastHot}. ${f.roastReserve}`,
          f.parkingShort + " A space cannot be reserved.",
          f.bigGroups,
        ]
      : [
          "Potvrdu dobijate porukom ili pozivom. Rezervacija se ne potvrđuje automatski.",
          "Ako želite mirniji sto, stolicu za decu ili dolazite sa psom, napišite to u napomeni.",
          `Praseće bajadere su vruće ${f.roastHot}. ${f.roastReserve}`,
          f.parkingShort + " Mesto ne može da se rezerviše.",
          f.bigGroups,
        ];
  return (
    <section className="my-8 rounded-sm border border-gold/40 bg-cream p-6">
      <h2 className="font-display text-2xl text-wine">
        {lang === "en" ? "Good to know" : "Dobro je znati"}
      </h2>
      <ul className="mt-3 space-y-2 text-ink-soft leading-relaxed">
        {items.map((t) => (
          <li key={t} className="flex gap-3">
            <span className="text-gold" aria-hidden="true">✦</span>
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}

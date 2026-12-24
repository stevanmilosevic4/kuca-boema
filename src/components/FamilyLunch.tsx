import Link from "next/link";
import type { Lang } from "@/data/site";

// Kratak deo "Za porodični ručak" na početnoj, sa linkom na posebnu stranu.
const T = {
  sr: {
    kicker: "Za porodični ručak",
    title: "Ručak sa decom, bakom i dekom",
    points: [
      "Stolice za decu i mirniji stolovi, dalje od muzike",
      "Preko dana je mirno: muzika je samo četvrtkom i petkom uveče",
      "Bašta za lepe dane i stolovi koji se spajaju za celu porodicu",
      "Praseće bajadere su vruće oko 15h, baš za kasniji ručak",
    ],
    cta: "Više o porodičnom ručku",
    href: "/porodicni-rucak/",
  },
  en: {
    kicker: "Family lunch",
    title: "Lunch with children and grandparents",
    points: [
      "High chairs and quieter tables, away from the music",
      "Daytime is calm: music is only on Thursday and Friday evenings",
      "A garden for good weather, and tables joined for the whole family",
      "The roast pork is hot at around 15:00, just right for a late lunch",
    ],
    cta: "More about family lunch",
    href: "/en/family-lunch/",
  },
} as const;

export default function FamilyLunch({ lang = "sr" }: { lang?: Lang }) {
  const t = T[lang];
  return (
    <section id="porodicni-rucak" className="bg-cream py-20">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">{t.kicker}</p>
        <h2 className="font-display text-3xl text-wine sm:text-4xl">{t.title}</h2>
        <div className="mx-auto my-6 h-px w-40 bg-gold/60" />
        <ul className="mx-auto max-w-xl space-y-2 text-left text-ink-soft">
          {t.points.map((p) => (
            <li key={p} className="flex gap-3">
              <span className="text-gold" aria-hidden="true">✦</span>
              {p}
            </li>
          ))}
        </ul>
        <Link
          href={t.href}
          className="mt-8 inline-block rounded-full border border-wine px-7 py-3 font-medium text-wine transition-colors hover:bg-wine hover:text-cream"
        >
          {t.cta}
        </Link>
      </div>
    </section>
  );
}

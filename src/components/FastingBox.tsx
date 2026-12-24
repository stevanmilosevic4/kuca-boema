import Link from "next/link";
import { dishesWithTag } from "@/data/menu-view";
import type { Lang } from "@/data/site";
import { TagBadge } from "./MenuList";

// Okvir "Posna jela" pri vrhu jelovnika: linkovi ka jelima ispod.
const T = {
  sr: {
    title: "Posna jela",
    intro: "Ova jela su posna:",
    fish: "Riba se jede samo u dane kada je dozvoljena.",
    more: "Više o posnoj hrani",
    moreHref: "/posna-hrana/",
  },
  en: {
    title: "Fasting (posno) dishes",
    intro: "Dishes suitable for Orthodox fasting:",
    fish: "Fish is eaten only on days when fish is allowed.",
    more: null,
    moreHref: null,
  },
} as const;

export default function FastingBox({ lang }: { lang: Lang }) {
  const t = T[lang];
  const posno = dishesWithTag("posno", lang);
  const riba = dishesWithTag("riba", lang);
  return (
    <section
      id="posna-jela"
      aria-labelledby="posna-jela-naslov"
      className="mx-auto mt-10 max-w-3xl rounded-sm border border-gold/40 bg-cream/5 p-6"
    >
      <h2 id="posna-jela-naslov" className="font-display text-2xl text-gold-soft">
        {t.title}
      </h2>
      <p className="mt-2 text-sm text-cream/70">{t.intro}</p>
      <ul className="mt-4 space-y-2">
        {posno.map((d) => (
          <li key={d.name} className="flex flex-wrap items-center gap-2">
            <a href={`#${d.anchor}`} className="text-cream underline decoration-gold/50 underline-offset-4 hover:text-gold-soft">
              {d.name}
            </a>
            {d.tags?.includes("preporuka") && <TagBadge tag="preporuka" lang={lang} />}
            {d.note && <span className="text-sm text-cream/60">· {d.note}</span>}
          </li>
        ))}
      </ul>
      <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-cream/70">
        <TagBadge tag="riba" lang={lang} />
        {riba.map((d, i) => (
          <span key={d.name}>
            <a href={`#${d.anchor}`} className="underline decoration-gold/50 underline-offset-4 hover:text-gold-soft">
              {d.name}
            </a>
            {i < riba.length - 1 ? "," : ""}
          </span>
        ))}
      </p>
      <p className="mt-1 text-sm text-cream/60">{t.fish}</p>
      {t.more && t.moreHref && (
        <p className="mt-4">
          <Link href={t.moreHref} className="text-sm text-gold-soft underline underline-offset-4 hover:text-cream">
            {t.more} →
          </Link>
        </p>
      )}
    </section>
  );
}

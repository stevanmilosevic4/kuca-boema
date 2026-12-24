import Link from "next/link";
import { dish } from "@/data/menu-view";
import { facts, site, type Lang } from "@/data/site";

// Sadržaj strane "Porodični ručak" — isti podaci za SR i EN.

const DISHES = [
  "Domaća supa",
  "Teleća čorba",
  "Sarmice od zelja",
  "Punjene paprike",
  "Juneći gulaš",
  "Ćevapi 300 g",
  "Praseće bajadere bez kostiju 1 kg",
];

const link = "text-wine underline decoration-gold underline-offset-4 hover:text-gold";
const h2 = "mt-10 font-display text-2xl text-wine";
const p = "mt-3 text-ink-soft leading-relaxed";

const T = {
  sr: {
    kicker: "Kuća Boema · Rakovica",
    h1: "Porodični ručak u Rakovici",
    lead: "Dolazite sa decom, bakom i dekom? Kod nas je preko dana mirno, a za stolom ima mesta za sve.",
    calmTitle: "Mirno preko dana",
    calm: "Muzika svira samo četvrtkom i petkom uveče, pa je ručak preko dana miran.",
    spaceTitle: "Mesta za celu porodicu",
    foodTitle: "Šta da naručite",
    food: "Domaća kuhinja: supe i čorbe, kuvana jela i roštilj. Nekoliko jela sa cenama iz jelovnika (u dinarima):",
    roast: "Praseće bajadere su vruće",
    roastEnd: ", taman za kasniji porodični ručak. Pre toga su tu kuvana jela i roštilj.",
    menu: "Ceo jelovnik",
    menuHref: "/jelovnik/",
    parkingTitle: "Parking",
    bookTitle: "Rezervacija",
    book: "Rezervišite sto online i u napomeni napišite ako želite mirniji sto, stolicu za decu ili dolazite sa psom.",
    bookCta: "Rezervišite sto",
    bookHref: "/rezervacije/",
    phone: site.phone.display,
    more: "Slavite nešto? Pogledajte",
    moreLabel: "proslave",
    moreHref: "/proslave/",
  },
  en: {
    kicker: "Kuća Boema · Rakovica · Belgrade",
    h1: "Family lunch in Rakovica, Belgrade",
    lead: "Coming with children and grandparents? Daytime here is calm, and there is room for everyone at the table.",
    calmTitle: "Calm during the day",
    calm: "Music plays only on Thursday and Friday evenings, so lunch during the day is quiet.",
    spaceTitle: "Room for the whole family",
    foodTitle: "What to order",
    food: "Home cooking: soups, slow-cooked dishes and grill. A few dishes with menu prices (in dinars):",
    roast: "Praseće bajadere (boneless roast pork) are hot",
    roastEnd: ", just right for a late family lunch. Before that, there are cooked dishes and grill.",
    menu: "Full menu",
    menuHref: "/en/menu/",
    parkingTitle: "Parking",
    bookTitle: "Booking",
    book: "Book a table online, and mention in the note if you want a quieter table or a high chair, or are bringing your dog.",
    bookCta: "Book a table",
    bookHref: "/en/reservations/",
    phone: site.phone.intl,
    more: "Celebrating something? See",
    moreLabel: "celebrations",
    moreHref: "/en/celebrations/",
  },
};

export default function FamilyLunchPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const f = facts[lang];
  const dishes = DISHES.map((n) => dish(n, lang));
  const space =
    lang === "en"
      ? [
          f.quietTables,
          "High chairs for children.",
          `${f.capacity} In good weather, the garden is open.`,
          f.tables,
        ]
      : [
          f.quietTables,
          "Stolice za decu.",
          `${f.capacity} Kad je lepo vreme, otvorena je bašta.`,
          f.tables,
        ];
  return (
    <>
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">{t.kicker}</p>
      <h1 className="font-display text-4xl text-wine sm:text-5xl">{t.h1}</h1>
      <div className="rule-gold my-6 max-w-xs" />
      <p className="text-lg text-ink-soft leading-relaxed">{t.lead}</p>

      <h2 className={h2}>{t.calmTitle}</h2>
      <p className={p}>
        {t.calm} {f.music}
      </p>

      <h2 className={h2}>{t.spaceTitle}</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-soft marker:text-gold">
        {space.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>

      <h2 className={h2}>{t.foodTitle}</h2>
      <p className={p}>{t.food}</p>
      <ul className="mt-4 divide-y divide-gold/20 rounded-sm border border-gold/30 bg-cream">
        {dishes.map((d) => (
          <li key={d.name} className="flex items-baseline gap-3 px-4 py-3">
            <div className="min-w-0">
              <p className="text-wine">{d.name}</p>
              {d.description && <p className="text-sm text-ink-soft">{d.description}</p>}
            </div>
            <span className="mx-1 flex-1 border-b border-dotted border-gold/40" />
            <span className="whitespace-nowrap font-medium text-wine">{d.price}</span>
          </li>
        ))}
      </ul>
      <p className={p}>
        {t.roast} {f.roastHot}
        {t.roastEnd}{" "}
        <Link href={t.menuHref} className={link}>
          {t.menu}
        </Link>
        .
      </p>

      <h2 className={h2}>{t.parkingTitle}</h2>
      <p className={p}>{f.parking}</p>

      <h2 className={h2}>{t.bookTitle}</h2>
      <p className={p}>
        {t.book} {f.confirmation}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Link
          href={t.bookHref}
          className="inline-block rounded-full bg-gold px-8 py-3 font-medium text-wine-dark transition-transform hover:scale-105"
        >
          {t.bookCta}
        </Link>
        <a href={`tel:${site.phone.tel}`} className={link}>
          {t.phone}
        </a>
      </div>

      <p className="mt-8 text-ink-soft">
        {t.more}{" "}
        <Link href={t.moreHref} className={link}>
          {t.moreLabel}
        </Link>
        .
      </p>
    </>
  );
}

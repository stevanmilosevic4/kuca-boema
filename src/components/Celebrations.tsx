import Link from "next/link";
import { celebrations, facts, site, type Lang } from "@/data/site";
import { faqSchema, type FaqItem } from "@/data/faq";

// Sadržaj strane o proslavama — isti podaci za /proslave/ i /en/celebrations/.

const T = {
  sr: {
    kicker: "Kuća Boema · Rakovica",
    h1: "Kafana za proslave u Beogradu",
    intro:
      "Rođendani, krštenja, slave i porodična okupljanja u Kući Boema u Rakovici: domaća kuhinja, praseće bajadere bez kostiju na stolu i domaćinski red.",
    tableCaption: "Proslave ukratko",
    callTitle: "Šta da nam kažete kad zovete",
    callList: [
      "datum",
      "broj gostiju",
      "broj dece",
      "mrsno ili posno",
      "da li želite muziku",
      "kako želite da budu raspoređeni stolovi",
    ],
    callText: "Za više od 15 osoba meni dogovaramo telefonom. Cenu dogovaramo zajedno, pa nas pozovite:",
    menuTitle: "Meni po dogovoru",
    menuText:
      "Meni slažemo zajedno sa vama, od predjela i čorbi do pečenja i domaćih dezerata. Po dogovoru spremamo i posnu trpezu.",
    faqTitle: "Česta pitanja o proslavama",
    ctaBook: "Rezervišite online",
    bookHref: "/rezervacije/",
    more: (
      <>
        Pogledajte i{" "}
        <Link href="/slave/" className="text-wine underline decoration-gold underline-offset-4 hover:text-gold">
          slave i krštenja
        </Link>
        ,{" "}
        <Link href="/porodicni-rucak/" className="text-wine underline decoration-gold underline-offset-4 hover:text-gold">
          porodični ručak
        </Link>
        ,{" "}
        <Link href="/posna-hrana/" className="text-wine underline decoration-gold underline-offset-4 hover:text-gold">
          posnu hranu
        </Link>{" "}
        ili{" "}
        <Link href="/jelovnik/" className="text-wine underline decoration-gold underline-offset-4 hover:text-gold">
          jelovnik
        </Link>
        .
      </>
    ),
  },
  en: {
    kicker: "Kuća Boema · Rakovica · Belgrade",
    h1: "Celebrations at a kafana in Belgrade",
    intro:
      "Birthdays, christenings, slava and family gatherings at Kuća Boema in Rakovica: home cooking, boneless roast pork (praseće bajadere) on the table and a warm welcome.",
    tableCaption: "Celebrations at a glance",
    callTitle: "What to tell us when you call",
    callList: [
      "the date",
      "number of guests",
      "number of children",
      "regular or fasting (posno) menu",
      "whether you want music",
      "how you would like the tables arranged",
    ],
    callText: "For more than 15 guests we agree the menu by phone. We agree the price together, so please call us:",
    menuTitle: "Menu agreed with you",
    menuText:
      "We put the menu together with you, from starters and soups to roast meat and homemade desserts. A fasting (posno) menu is possible too.",
    faqTitle: "Questions about celebrations",
    ctaBook: "Book online",
    bookHref: "/en/reservations/",
    more: (
      <>
        See also{" "}
        <Link href="/en/family-lunch/" className="text-wine underline decoration-gold underline-offset-4 hover:text-gold">
          family lunch
        </Link>{" "}
        or the{" "}
        <Link href="/en/menu/" className="text-wine underline decoration-gold underline-offset-4 hover:text-gold">
          menu
        </Link>
        .
      </>
    ),
  },
};

export const celebrationFaq: Record<Lang, FaqItem[]> = {
  sr: [
    {
      q: "Koliko gostiju može da stane?",
      a: `${facts.sr.capacity} Proslava može biti i zatvorena, samo za vaše društvo, do 80 gostiju.`,
    },
    { q: "Da li svi možemo da sedimo za jednim stolom?", a: `Možete. ${facts.sr.tables}` },
    { q: "Da li ima parkinga?", a: facts.sr.parking },
    {
      q: "Da li spremate posnu trpezu?",
      a: "Spremamo, po dogovoru. Od posnih jela imamo posnu pitu sa pečurkama (preporuka kuće) i sa krompirom, posne uštipke sa ajvarom ili džemom, lignje na žaru i ribu za dane kada je riba dozvoljena.",
    },
    {
      q: "Da li ima muzike?",
      a: "Petkom od 20h sviraju klavijature, pevač i pevačica, i tada je muzika uračunata u cenu. Četvrtkom od 19h sviraju tamburaši.",
    },
    { q: "Kolika je cena proslave?", a: "Cenu dogovaramo zajedno, prema meniju i broju gostiju. Pozovite nas." },
  ],
  en: [
    {
      q: "How many guests can you seat?",
      a: `${facts.en.capacity} The event can also be private, just for your group, up to 80 guests.`,
    },
    { q: "Can we all sit at one table?", a: `Yes. ${facts.en.tables}` },
    { q: "Is there parking?", a: facts.en.parking },
    {
      q: "Do you prepare a fasting (posno) menu?",
      a: "Yes, by arrangement. Our fasting dishes are fasting pie with mushrooms (house recommendation) or potatoes, fasting uštipci with ajvar or jam, grilled squid, and fish on days when fish is allowed.",
    },
    {
      q: "Is there music?",
      a: "On Fridays from 20:00 a keyboard player with a male and a female singer perform, and the music is included in the price. On Thursdays from 19:00, tamburica players perform.",
    },
    { q: "How much does a celebration cost?", a: "We agree the price together, based on the menu and the number of guests. Please call us." },
  ],
};

const h2 = "mt-10 font-display text-2xl text-wine";
const p = "mt-3 text-ink-soft leading-relaxed";

export default function Celebrations({ lang }: { lang: Lang }) {
  const t = T[lang];
  const rows = celebrations[lang].rows;
  const faq = celebrationFaq[lang];
  return (
    <>
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">{t.kicker}</p>
      <h1 className="font-display text-4xl text-wine sm:text-5xl">{t.h1}</h1>
      <div className="rule-gold my-6 max-w-xs" />

      <table className="w-full border-collapse overflow-hidden rounded-sm border border-gold/40 bg-cream text-left">
        <caption className="mb-2 text-left text-sm uppercase tracking-[0.2em] text-gold">
          {t.tableCaption}
        </caption>
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k} className="border-b border-gold/20 last:border-0">
              <th scope="row" className="w-2/5 px-4 py-3 align-top font-medium text-wine">
                {k}
              </th>
              <td className="px-4 py-3 text-ink-soft">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="mt-6 text-ink-soft leading-relaxed">{t.intro}</p>

      <h2 className={h2}>{t.callTitle}</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-soft marker:text-gold">
        {t.callList.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <p className={p}>
        {t.callText}{" "}
        <a href={`tel:${site.phone.tel}`} className="font-medium text-wine underline decoration-gold underline-offset-4">
          {lang === "en" ? site.phone.intl : site.phone.display}
        </a>
        .
      </p>

      <h2 className={h2}>{t.menuTitle}</h2>
      <p className={p}>{t.menuText}</p>

      <h2 className={h2}>{t.faqTitle}</h2>
      <dl className="mt-3 divide-y divide-gold/20">
        {faq.map((f) => (
          <div key={f.q} className="py-4">
            <dt className="font-medium text-wine">{f.q}</dt>
            <dd className="mt-1 leading-relaxed text-ink-soft">{f.a}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href={`tel:${site.phone.tel}`}
          className="inline-block rounded-full bg-gold px-8 py-3 font-medium text-wine-dark transition-transform hover:scale-105"
        >
          {lang === "en" ? "Call us" : "Pozovite nas"}
        </a>
        <Link
          href={t.bookHref}
          className="inline-block rounded-full border border-wine px-8 py-3 font-medium text-wine hover:bg-wine hover:text-cream"
        >
          {t.ctaBook}
        </Link>
      </div>

      <p className="mt-8 text-ink-soft">{t.more}</p>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faq, lang)) }}
      />
    </>
  );
}

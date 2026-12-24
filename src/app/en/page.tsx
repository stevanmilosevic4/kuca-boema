import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import SetLang from "@/components/SetLang";
import { faqEn, faqSchema } from "@/data/faq";
import { facts, site } from "@/data/site";
import { pageAlternates } from "@/data/pages";

// English page for visitors and English-language search / AI assistants.
// Facts come from src/data/site.ts and src/data/faq.ts — the same source
// as the Serbian pages.
export const metadata: Metadata = {
  title: "Traditional Serbian restaurant in Rakovica, Belgrade",
  description:
    "Kuća Boema is a Serbian restaurant and kafana in Rakovica, Belgrade: boneless roast pork, grill, home cooking, fasting dishes and live music on Thursdays and Fridays.",
  alternates: pageAlternates("/en/"),
  openGraph: {
    title: "Kuća Boema — traditional Serbian restaurant in Belgrade",
    description:
      "Boneless roast pork, grill, home cooking and live music on Thursdays and Fridays. Hasanaginice 8a, Rakovica, Belgrade.",
    locale: "en_GB",
    type: "website",
    images: ["/logo/og.jpg"],
  },
};

const en = facts.en;
const link = "text-wine underline decoration-gold underline-offset-4 hover:text-gold";
const schema = faqSchema(faqEn, "en");

export default function EnglishPage() {
  return (
    <PageShell lang="en">
      <SetLang lang="en" />
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">
        Kuća Boema · Rakovica · Belgrade
      </p>
      <h1 className="font-display text-4xl text-wine sm:text-5xl">
        Traditional Serbian restaurant in Rakovica, Belgrade
      </h1>
      <div className="rule-gold my-6 max-w-xs" />

      <p className="mb-4 text-ink-soft leading-relaxed">
        Kuća Boema is a traditional Serbian restaurant — a <em>kafana</em> — in
        Rakovica, Belgrade. We cook home-style Serbian food: roast meat, grill,
        stews, homemade pies and cold platters, with homemade rakija and a
        garden for warm days.
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">
        House specialty: praseće bajadere, boneless roast pork
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        The pig is deboned first and then roasted, so it comes to the table
        with a crisp crust and no bones. It is hot {en.roastHot}. Price:{" "}
        {en.roastPrice}. You can eat in or take it away by the kilo.
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/galerija/sm/prasece-bajaderice-tanjir.jpg"
        alt="Praseće bajadere, boneless roast pork, on a plate at Kuća Boema"
        loading="lazy"
        className="mt-6 w-full max-w-md rounded-sm border border-gold/30"
      />

      <h2 className="mt-10 font-display text-2xl text-wine">
        Traditional Serbian food
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        The roast is our signature, but the whole menu is traditional home
        cooking:
      </p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-soft leading-relaxed">
        <li>
          <strong>From the grill:</strong> ćevapi and pljeskavica (300 g, also
          with kajmak), rolled pork loin (vešalica) and mixed grill.
        </li>
        <li>
          <strong>Slow-cooked dishes:</strong> sarma (stuffed cabbage rolls),
          mućkalica (pork and pepper stew), beef goulash, stuffed peppers,
          baked beans (prebranac) and bean stew.
        </li>
        <li>
          <strong>Roasts and classics:</strong> veal baked under the bell
          (ispod sača), roast lamb and Karađorđeva schnitzel.
        </li>
        <li>
          <strong>Starters:</strong> kajmak, prosciutto, kulen sausage,
          čvarci, aged cheese, veal soup and homemade pie.
        </li>
        <li>
          <strong>Fasting (posno):</strong> fasting pie with mushrooms (house
          recommendation) or potatoes, fasting uštipci with ajvar or jam,
          grilled squid, and fish on days when fish is allowed.
        </li>
        <li>
          <strong>Also:</strong> fresh Serbian salads, homemade desserts, and
          breakfast with uštipci (fried dough) and kačamak.
        </li>
      </ul>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Live music on Thursdays and Fridays
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        {en.music} {en.quietTables}
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">Space and comfort</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-soft leading-relaxed">
        <li>{en.capacity}</li>
        <li>{en.tables}</li>
        <li>{en.amenities}</li>
        <li>{en.parking}</li>
      </ul>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Coming with children or grandparents? See{" "}
        <Link href="/en/family-lunch/" className={link}>
          family lunch
        </Link>
        . Planning a slava, birthday or christening? See{" "}
        <Link href="/en/celebrations/" className={link}>
          celebrations
        </Link>
        .
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Opening hours and location
      </h2>
      <ul className="mt-3 space-y-1 text-ink-soft leading-relaxed">
        <li>Tuesday – Saturday: 09:00 – 23:00</li>
        <li>Sunday: 10:00 – 20:00</li>
        <li>Monday: closed</li>
      </ul>
      <address className="mt-4 not-italic text-ink-soft leading-relaxed">
        {en.address}
      </address>
      <a href={site.maps} target="_blank" rel="noopener noreferrer" className={`mt-2 inline-block ${link}`}>
        Open in Google Maps →
      </a>

      <h2 className="mt-10 font-display text-2xl text-wine">Reservations</h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Fill in the short{" "}
        <Link href="/en/reservations/" className={link}>
          online booking form
        </Link>{" "}
        and tell us when you are coming and how many of you there are.{" "}
        {en.confirmation}
      </p>
      <p className="mt-3 text-ink-soft leading-relaxed">
        The{" "}
        <Link href="/en/menu/" className={link}>
          full menu with prices
        </Link>{" "}
        is available in English. Prices are in Serbian dinars (RSD).
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Frequently asked questions
      </h2>
      <dl className="mt-3 divide-y divide-gold/20">
        {faqEn.map((f) => (
          <div key={f.q} className="py-4">
            <dt className="font-medium text-wine">{f.q}</dt>
            <dd className="mt-1 leading-relaxed text-ink-soft">
              {f.a}
              {f.link && (
                <>
                  {" "}
                  <Link href={f.link.href} className={link}>
                    {f.link.label}
                  </Link>
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </PageShell>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import SetLang from "@/components/SetLang";

// English page for visitors and English-language search / AI assistants.
// Facts mirror the Serbian homepage — keep both in sync.
export const metadata: Metadata = {
  title: "Traditional Serbian restaurant in Belgrade",
  description:
    "Kuća Boema is a traditional Serbian restaurant (kafana) in Rakovica, Belgrade: boneless roast pork, grill, home cooking and live music on Thursdays and Fridays. +381 60 500 9551.",
  alternates: {
    canonical: "/en/",
    languages: { sr: "/", en: "/en/" },
  },
  openGraph: {
    title: "Kuća Boema — traditional Serbian restaurant in Belgrade",
    description:
      "Boneless roast pork, grill, home cooking and live music on Thursdays and Fridays. Hasanaginice 8a, Rakovica, Belgrade.",
    locale: "en_GB",
    type: "website",
    images: ["/logo/og.jpg"],
  },
};

const faqEn = [
  {
    q: "Where is Kuća Boema?",
    a: "Kuća Boema is at Hasanaginice 8a, in the Rakovica district of Belgrade, Serbia.",
  },
  {
    q: "What are the opening hours?",
    a: "Tuesday to Saturday 09:00–23:00, Sunday 10:00–20:00. Closed on Mondays.",
  },
  {
    q: "What is the house specialty?",
    a: "Boneless roast pork (praseće pečenje bez kosti), served fresh and hot every day at around 15:00.",
  },
  {
    q: "What else is on the menu?",
    a: "Traditional Serbian home cooking: grilled ćevapi and pljeskavica, sarma, mućkalica, beef goulash, stuffed peppers, veal baked under the bell, roast lamb, Karađorđeva schnitzel, cold platters with kajmak, prosciutto and kulen, fish, salads and homemade desserts. Breakfast is served too.",
  },
  {
    q: "Is there live music?",
    a: "Yes. On Thursdays from 19:00, tamburica players perform. On Fridays from 20:00 there is live music with a keyboard player, a male singer and a female singer.",
  },
  {
    q: "How do I book a table?",
    a: "Call +381 60 500 9551 or +381 11 359 2765, or message @kucaboema on Instagram.",
  },
  {
    q: "Can I order takeaway?",
    a: "Yes. Every dish can be ordered to take away. Please call ahead.",
  },
  {
    q: "Do you host celebrations?",
    a: "Yes. Birthdays, christenings, family gatherings and slava (the Serbian family saint's day), also for larger groups. The menu is agreed in advance.",
  },
  {
    q: "Is there parking?",
    a: "Yes. There is plenty of public parking around the restaurant.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "en",
  mainEntity: faqEn.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function EnglishPage() {
  return (
    <PageShell>
      <SetLang lang="en" />
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">
        Kuća Boema · Rakovica · Belgrade
      </p>
      <h1 className="font-display text-4xl text-wine sm:text-5xl">
        Traditional Serbian restaurant in Belgrade
      </h1>
      <div className="rule-gold my-6 max-w-xs" />

      <p className="mb-4 text-ink-soft leading-relaxed">
        Kuća Boema is a traditional Serbian restaurant — a <em>kafana</em> — in
        Rakovica, Belgrade. We cook home-style Serbian food: roast meat, grill,
        stews, homemade pies and cold platters, with homemade rakija and a
        garden for warm days.
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">
        House specialty: boneless roast pork
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Our best-known dish is boneless roast pork with a crisp crust. It
        comes out fresh and hot every day at around 15:00. You can eat in or
        order it to take away.
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/galerija/sm/prasece-bajaderice-tanjir.jpg"
        alt="Boneless roast pork at Kuća Boema, Belgrade"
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
          <strong>From the grill:</strong> ćevapi, pljeskavica (Serbian
          burger), rolled pork loin (vešalica) and mixed grill platters.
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
          <strong>Also:</strong> fish, fresh Serbian salads, homemade
          desserts, and breakfast with uštipci (fried dough) and kačamak.
        </li>
      </ul>

      <h2 className="mt-10 font-display text-2xl text-wine">
        Live music on Thursdays and Fridays
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        On Thursdays from 19:00, tamburica players perform. On Fridays from
        20:00 we have live music with a keyboard player, a male singer and a
        female singer. Please book a
        table in advance.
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
        Hasanaginice 8a, Rakovica, 11090 Belgrade, Serbia
      </address>
      <a
        href="https://maps.app.goo.gl/LbJMdimcwjd8ATsN8"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-block text-wine underline decoration-gold underline-offset-4 hover:text-gold"
      >
        Open in Google Maps →
      </a>

      <h2 className="mt-10 font-display text-2xl text-wine">Reservations</h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Call{" "}
        <a
          href="tel:+381605009551"
          className="text-wine underline decoration-gold underline-offset-4"
        >
          +381 60 500 9551
        </a>{" "}
        or{" "}
        <a
          href="tel:+381113592765"
          className="text-wine underline decoration-gold underline-offset-4"
        >
          +381 11 359 2765
        </a>
        , or message{" "}
        <a
          href="https://www.instagram.com/kucaboema/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-wine underline decoration-gold underline-offset-4"
        >
          @kucaboema
        </a>{" "}
        on Instagram.
      </p>
      <p className="mt-3 text-ink-soft leading-relaxed">
        The{" "}
        <Link
          href="/en/menu/"
          className="text-wine underline decoration-gold underline-offset-4"
        >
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
            <dd className="mt-1 leading-relaxed text-ink-soft">{f.a}</dd>
          </div>
        ))}
      </dl>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </PageShell>
  );
}

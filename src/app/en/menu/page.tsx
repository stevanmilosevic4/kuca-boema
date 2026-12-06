import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SetLang from "@/components/SetLang";
import { menu } from "@/data/menu";
import { categoryEn, translateItem } from "@/data/menu-en";

// English menu. Dishes and prices come from src/data/menu.ts (the same
// source as /jelovnik/), so the two menus can never drift apart.
export const metadata: Metadata = {
  title: "Menu in English",
  description:
    "Full menu of Kuća Boema, a traditional Serbian restaurant in Rakovica, Belgrade, in English: boneless roast pork, grill, home-cooked dishes, salads and drinks. Prices in RSD.",
  alternates: {
    canonical: "/en/menu/",
    languages: { sr: "/jelovnik/", en: "/en/menu/" },
  },
  openGraph: {
    title: "Menu in English — Kuća Boema, Belgrade",
    description:
      "Boneless roast pork, grill, home-cooked Serbian dishes and drinks. Prices in Serbian dinars (RSD).",
    locale: "en_GB",
    type: "website",
    images: ["/logo/og.jpg"],
  },
};

const menuEn = menu.map((c) => ({
  id: c.id,
  title: categoryEn[c.id] ?? c.title,
  items: c.items.map((i) => ({ ...translateItem(i), price: i.price })),
}));

const menuSchema = {
  "@context": "https://schema.org",
  "@type": "Menu",
  name: "Menu — Kuća Boema",
  url: "https://kucaboema.rs/en/menu/",
  inLanguage: "en",
  hasMenuSection: menuEn.map((c) => ({
    "@type": "MenuSection",
    name: c.title.replace("★", "").trim(),
    hasMenuItem: c.items.map((i) => ({
      "@type": "MenuItem",
      name: i.name,
      ...(i.description ? { description: i.description } : {}),
      offers: {
        "@type": "Offer",
        price: i.price.replace(/\./g, ""),
        priceCurrency: "RSD",
      },
    })),
  })),
};

export default function EnglishMenuPage() {
  return (
    <>
      <SetLang lang="en" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema) }}
      />
      <Navbar />
      <main className="flex-1 bg-wine-dark py-16 text-cream">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold-soft">
              Traditional Serbian restaurant · Rakovica, Belgrade
            </p>
            <h1 className="font-display text-4xl text-cream sm:text-5xl">
              Menu
            </h1>
            <div className="mx-auto my-6 h-px w-40 bg-gold/60" />
            <p className="mx-auto max-w-xl text-cream/70">
              All prices are in Serbian dinars (RSD), tax included. Boneless
              roast pork comes out hot every day at around 15:00. Every dish
              can be ordered to take away: +381 60 500 9551.
            </p>
          </div>

          <nav className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2">
            {menuEn.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="rounded-full border border-gold/40 px-3 py-1 text-sm text-cream/80 transition-colors hover:bg-gold hover:text-wine-dark"
              >
                {c.title}
              </a>
            ))}
          </nav>

          <div className="mt-14 grid gap-x-14 gap-y-12 md:grid-cols-2">
            {menuEn.map((category) => (
              <div key={category.id} id={category.id}>
                <h2 className="font-display text-2xl text-gold-soft">
                  {category.title}
                </h2>
                <div className="mt-2 mb-5 h-px w-full bg-gold/25" />
                <ul className="space-y-4">
                  {category.items.map((item) => (
                    <li key={item.name} className="flex items-baseline gap-3">
                      <div className="min-w-0">
                        <p className="text-cream">{item.name}</p>
                        {item.description && (
                          <p className="text-sm text-cream/55">
                            {item.description}
                          </p>
                        )}
                      </div>
                      <span className="mx-1 flex-1 border-b border-dotted border-gold/30" />
                      <span className="whitespace-nowrap font-medium text-gold-soft">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <a
              href="tel:+381605009551"
              className="inline-block rounded-full bg-gold px-8 py-3 font-medium text-wine-dark transition-transform hover:scale-105"
            >
              Reservations: +381 60 500 9551
            </a>
            <p className="mt-6">
              <Link
                href="/en/"
                className="text-cream/70 underline decoration-gold/50 underline-offset-4 hover:text-gold-soft"
              >
                ← Back to the English page
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

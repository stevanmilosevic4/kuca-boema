import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SetLang from "@/components/SetLang";
import MenuList from "@/components/MenuList";
import FastingBox from "@/components/FastingBox";
import { MENU_CHECKED } from "@/data/menu";
import { menuSchema, menuSections } from "@/data/menu-view";
import { facts, site } from "@/data/site";
import { pageAlternates } from "@/data/pages";

// English menu. Dishes and prices come from src/data/menu.ts (the same
// source as /jelovnik/), so the two menus can never drift apart.
export const metadata: Metadata = {
  title: { absolute: "Menu and prices — Kuća Boema, restaurant in Rakovica, Belgrade" },
  description:
    "Menu with prices at Kuća Boema in Rakovica, Belgrade: boneless roast pork (praseće bajadere), grill, home cooking, fasting dishes, salads and drinks.",
  alternates: pageAlternates("/en/menu/"),
  openGraph: {
    title: "Menu and prices — Kuća Boema, Belgrade",
    description:
      "Boneless roast pork, grill, home-cooked Serbian dishes, fasting dishes and drinks. Prices in Serbian dinars (RSD).",
    locale: "en_GB",
    type: "website",
    images: ["/logo/og.jpg"],
  },
};

const sections = menuSections("en");
const schema = menuSchema("en");

export default function EnglishMenuPage() {
  return (
    <>
      <SetLang lang="en" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Navbar />
      <main className="flex-1 bg-wine-dark py-16 text-cream">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold-soft">
              Traditional Serbian restaurant · Rakovica, Belgrade
            </p>
            <h1 className="font-display text-4xl text-cream sm:text-5xl">
              Menu and prices
            </h1>
            <div className="mx-auto my-6 h-px w-40 bg-gold/60" />
            <p className="mx-auto max-w-xl text-cream/75">
              All prices are in Serbian dinars (RSD), tax included.
            </p>
            <p className="mx-auto mt-3 max-w-xl text-cream/75">
              Praseće bajadere (boneless roast pork) are hot {facts.en.roastHot}:{" "}
              {facts.en.roastPrice}. {facts.en.takeaway} Phone:{" "}
              <a href={`tel:${site.phone.tel}`} className="text-gold-soft underline underline-offset-4">
                {site.phone.intl}
              </a>
              .
            </p>
            <p className="mt-4 text-sm text-cream/55">
              Prices checked: <time dateTime={MENU_CHECKED.iso}>{MENU_CHECKED.en}</time>
            </p>
          </div>

          <FastingBox lang="en" />

          <nav aria-label="Menu sections" className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2">
            {sections.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="rounded-full border border-gold/40 px-3 py-1 text-sm text-cream/80 transition-colors hover:bg-gold hover:text-wine-dark"
              >
                {c.title}
              </a>
            ))}
          </nav>

          <MenuList sections={sections} lang="en" />

          <div className="mt-16 text-center">
            <Link
              href="/en/reservations/"
              className="inline-block rounded-full bg-gold px-8 py-3 font-medium text-wine-dark transition-transform hover:scale-105"
            >
              Book a table online
            </Link>
            <p className="mt-6 text-cream/70">
              <Link href="/en/family-lunch/" className="underline decoration-gold/50 underline-offset-4 hover:text-gold-soft">
                Family lunch
              </Link>{" "}
              ·{" "}
              <Link href="/en/celebrations/" className="underline decoration-gold/50 underline-offset-4 hover:text-gold-soft">
                Celebrations
              </Link>
            </p>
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
      <Footer lang="en" />
    </>
  );
}

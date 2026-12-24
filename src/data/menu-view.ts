// Jelovnik pripremljen za prikaz i za strukturirane podatke (schema),
// na srpskom i engleskom. Izvor je uvek src/data/menu.ts.

import { menu, type MenuItem, type MenuTag } from "./menu";
import { categoryEn, translateItem } from "./menu-en";
import type { Lang } from "./site";
import { dishAnchor, type MenuRow, type MenuSectionView } from "@/components/MenuList";

function row(item: MenuItem, lang: Lang): MenuRow {
  const t = lang === "en" ? translateItem(item) : item;
  return {
    name: t.name,
    description: t.description,
    note: t.note,
    price: item.price,
    tags: item.tags,
    anchor: dishAnchor(item.name),
  };
}

export function menuSections(lang: Lang): MenuSectionView[] {
  return menu.map((c) => ({
    id: c.id,
    title: lang === "en" ? (categoryEn[c.id] ?? c.title) : c.title,
    items: c.items.map((i) => row(i, lang)),
  }));
}

/** Sva jela sa datom oznakom, redom kao u jelovniku. */
export function dishesWithTag(tag: MenuTag, lang: Lang): MenuRow[] {
  return menu.flatMap((c) => c.items.filter((i) => i.tags?.includes(tag)).map((i) => row(i, lang)));
}

/** Jedno jelo po tačnom srpskom imenu iz menu.ts. */
export function dish(name: string, lang: Lang): MenuRow {
  for (const c of menu) {
    const i = c.items.find((x) => x.name === name);
    if (i) return row(i, lang);
  }
  throw new Error(`Jelo nije u jelovniku: ${name}`);
}

const FASTING_WORD: Record<Lang, Record<MenuTag, string>> = {
  sr: { posno: "posno", riba: "riba, za dane kada je riba dozvoljena", preporuka: "preporuka kuće" },
  en: {
    posno: "fasting (posno)",
    riba: "fish, for days when fish is allowed",
    preporuka: "house recommendation",
  },
};

/** Menu JSON-LD iz istog izvora kao vidljiv jelovnik. */
export function menuSchema(lang: Lang) {
  const url = lang === "en" ? "https://kucaboema.rs/en/menu/" : "https://kucaboema.rs/jelovnik/";
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: lang === "en" ? "Menu — Kuća Boema" : "Jelovnik — Kuća Boema",
    url,
    inLanguage: lang,
    hasMenuSection: menuSections(lang).map((c) => ({
      "@type": "MenuSection",
      name: c.title.replace("★", "").trim(),
      hasMenuItem: c.items.map((i) => {
        const parts = [
          i.description,
          i.note,
          ...(i.tags ?? []).map((t) => FASTING_WORD[lang][t]),
        ].filter(Boolean);
        return {
          "@type": "MenuItem",
          name: i.name,
          ...(parts.length ? { description: parts.join(". ") } : {}),
          ...(i.price
            ? {
                offers: {
                  "@type": "Offer",
                  price: i.price.replace(/\./g, ""),
                  priceCurrency: "RSD",
                },
              }
            : {}),
        };
      }),
    })),
  };
}

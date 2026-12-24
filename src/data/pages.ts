// Spisak javnih strana: za sitemap, hreflang parove i dugme za jezik.
//
// lastmod = datum kada je SADRŽAJ te strane stvarno menjan.
// Kad izmeniš stranu, upiši ovde današnji datum (i samo za tu stranu).

export type PageEntry = {
  path: string;
  lastmod: string; // YYYY-MM-DD
  priority: number;
  /** Isti sadržaj na drugom jeziku. */
  en?: string;
};

export const pages: PageEntry[] = [
  { path: "/", lastmod: "2026-12-24", priority: 1, en: "/en/" },
  { path: "/jelovnik/", lastmod: "2026-12-24", priority: 0.9, en: "/en/menu/" },
  { path: "/rezervacije/", lastmod: "2026-12-24", priority: 0.8, en: "/en/reservations/" },
  { path: "/proslave/", lastmod: "2026-12-24", priority: 0.8, en: "/en/celebrations/" },
  { path: "/slave/", lastmod: "2026-12-24", priority: 0.8 },
  { path: "/porodicni-rucak/", lastmod: "2026-12-24", priority: 0.8, en: "/en/family-lunch/" },
  { path: "/posna-hrana/", lastmod: "2026-12-24", priority: 0.8 },
  { path: "/blog/", lastmod: "2026-12-24", priority: 0.5 },
  { path: "/blog/post-i-posna-pita/", lastmod: "2026-12-24", priority: 0.6 },
  { path: "/blog/prasece-bajaderice-beograd/", lastmod: "2026-12-24", priority: 0.6 },
  { path: "/blog/gde-jesti-pecenje-u-beogradu/", lastmod: "2026-12-24", priority: 0.7 },
  { path: "/blog/kafana-za-slavu-rakovica/", lastmod: "2026-12-24", priority: 0.6 },
  { path: "/blog/rostilj-i-pecenje-beograd/", lastmod: "2026-12-24", priority: 0.5 },
  { path: "/blog/najbolja-boemska-kafana-u-beogradu/", lastmod: "2026-12-24", priority: 0.5 },
  { path: "/blog/kafana-sa-tamburasima/", lastmod: "2026-12-24", priority: 0.5 },
  { path: "/blog/kafana-sa-starogradskom-muzikom/", lastmod: "2026-12-24", priority: 0.5 },
  { path: "/blog/boemsko-vece-u-beogradu/", lastmod: "2026-12-24", priority: 0.5 },
  // Engleske strane
  { path: "/en/", lastmod: "2026-12-24", priority: 0.7 },
  { path: "/en/menu/", lastmod: "2026-12-24", priority: 0.7 },
  { path: "/en/reservations/", lastmod: "2026-12-24", priority: 0.6 },
  { path: "/en/celebrations/", lastmod: "2026-12-24", priority: 0.6 },
  { path: "/en/family-lunch/", lastmod: "2026-12-24", priority: 0.6 },
];

/** Par srpska ↔ engleska za datu adresu (u oba smera). */
export function langPair(path: string): { sr: string; en: string } | null {
  const sr = pages.find((p) => p.path === path && p.en);
  if (sr?.en) return { sr: sr.path, en: sr.en };
  const fromEn = pages.find((p) => p.en === path);
  if (fromEn?.en) return { sr: fromEn.path, en: fromEn.en };
  return null;
}

/** canonical + hreflang (sr, en, x-default) za metadata.alternates. */
export function pageAlternates(path: string) {
  const pair = langPair(path);
  if (!pair) return { canonical: path };
  return {
    canonical: path,
    languages: { sr: pair.sr, en: pair.en, "x-default": pair.sr },
  };
}

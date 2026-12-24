import type { MenuTag } from "@/data/menu";
import type { Lang } from "@/data/site";

// Prikaz kategorija jelovnika — isti za /jelovnik/, /en/menu/ i početnu.

export type MenuRow = {
  name: string;
  description?: string;
  note?: string;
  price: string | null;
  tags?: MenuTag[];
  /** Sidro za linkove ("#jelo-..."). */
  anchor?: string;
};

export type MenuSectionView = { id: string; title: string; items: MenuRow[] };

export const TAG_LABEL: Record<Lang, Record<MenuTag, string>> = {
  sr: { posno: "Posno", riba: "Riba", preporuka: "Preporuka kuće" },
  en: { posno: "Fasting (posno)", riba: "Fish", preporuka: "House recommendation" },
};

const TAG_STYLE: Record<MenuTag, string> = {
  posno: "border-emerald-300/60 bg-emerald-900/40 text-emerald-100",
  riba: "border-sky-300/60 bg-sky-900/40 text-sky-100",
  preporuka: "border-gold bg-gold/20 text-gold-soft",
};

/** "Posna pita sa pečurkama" -> "jelo-posna-pita-sa-pecurkama" */
export function dishAnchor(name: string): string {
  return (
    "jelo-" +
    name
      .toLowerCase()
      .replace(/đ/g, "dj")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

export function TagBadge({ tag, lang }: { tag: MenuTag; lang: Lang }) {
  return (
    <span
      className={`inline-block rounded-full border px-2 py-0.5 text-xs font-medium ${TAG_STYLE[tag]}`}
    >
      {TAG_LABEL[lang][tag]}
    </span>
  );
}

export default function MenuList({
  sections,
  lang,
  headingLevel = 2,
}: {
  sections: MenuSectionView[];
  lang: Lang;
  headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="mt-14 grid gap-x-14 gap-y-12 md:grid-cols-2">
      {sections.map((category) => (
        <div key={category.id} id={category.id}>
          <H className="font-display text-2xl text-gold-soft">{category.title}</H>
          <div className="mt-2 mb-5 h-px w-full bg-gold/25" />
          <ul className="space-y-4">
            {category.items.map((item) => (
              <li
                key={item.name}
                id={item.anchor}
                className="flex scroll-mt-24 items-baseline gap-3"
              >
                <div className="min-w-0">
                  <p className="text-cream">{item.name}</p>
                  {item.tags && item.tags.length > 0 && (
                    <p className="mt-1 flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <TagBadge key={t} tag={t} lang={lang} />
                      ))}
                    </p>
                  )}
                  {item.description && (
                    <p className="text-sm text-cream/60">{item.description}</p>
                  )}
                  {item.note && (
                    <p className="text-sm text-emerald-100/80">{item.note}</p>
                  )}
                </div>
                {item.price && (
                  <>
                    <span className="mx-1 flex-1 border-b border-dotted border-gold/30" />
                    <span className="whitespace-nowrap font-medium text-gold-soft">
                      {item.price}
                    </span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

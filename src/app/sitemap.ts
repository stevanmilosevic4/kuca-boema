import type { MetadataRoute } from "next";
import { langPair, pages } from "@/data/pages";

// Obavezno uz output: "export" — generiše se statički u build-u.
export const dynamic = "force-static";

const BASE = "https://kucaboema.rs";

// Sve javne strane (bez /menu — to je samo preusmerenje za QR kodove).
// Datum izmene je stvarni datum promene strane, iz src/data/pages.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => {
    const pair = langPair(p.path);
    return {
      url: `${BASE}${p.path}`,
      lastModified: p.lastmod,
      changeFrequency: "monthly",
      priority: p.priority,
      ...(pair
        ? {
            alternates: {
              languages: {
                sr: `${BASE}${pair.sr}`,
                en: `${BASE}${pair.en}`,
                "x-default": `${BASE}${pair.sr}`,
              },
            },
          }
        : {}),
    };
  });
}

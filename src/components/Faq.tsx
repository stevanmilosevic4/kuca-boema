import Link from "next/link";
import { faq, faqEn, faqSchema } from "@/data/faq";
import type { Lang } from "@/data/site";

// Česta pitanja — vidljiv tekst + FAQPage JSON-LD iz istog izvora.
export default function Faq({ lang = "sr" }: { lang?: Lang }) {
  const items = lang === "en" ? faqEn : faq;
  const schema = faqSchema(items, lang);
  return (
    <section id="pitanja" className="bg-paper py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">
            {lang === "en" ? "Good to know" : "Dobro je znati"}
          </p>
          <h2 className="font-display text-4xl text-wine sm:text-5xl">
            {lang === "en" ? "Frequently asked questions" : "Česta pitanja"}
          </h2>
          <div className="mx-auto my-6 h-px w-40 bg-gold/60" />
        </div>

        <dl className="mt-10 divide-y divide-gold/20">
          {items.map((f) => (
            <div key={f.q} className="py-5">
              <dt className="font-display text-xl text-wine">{f.q}</dt>
              <dd className="mt-2 leading-relaxed text-ink-soft">
                {f.a}
                {f.link && (
                  <>
                    {" "}
                    <Link
                      href={f.link.href}
                      className="text-wine underline decoration-gold underline-offset-4 hover:text-gold"
                    >
                      {f.link.label}
                    </Link>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </section>
  );
}

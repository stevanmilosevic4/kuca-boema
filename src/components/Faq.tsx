import Link from "next/link";
import { faq } from "@/data/faq";

// Česta pitanja — vidljiv tekst + FAQPage JSON-LD iz istog izvora.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Faq() {
  return (
    <section id="pitanja" className="bg-paper py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">
            Dobro je znati
          </p>
          <h2 className="font-display text-4xl text-wine sm:text-5xl">
            Česta pitanja
          </h2>
          <div className="mx-auto my-6 h-px w-40 bg-gold/60" />
        </div>

        <dl className="mt-10 divide-y divide-gold/20">
          {faq.map((f) => (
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </section>
  );
}

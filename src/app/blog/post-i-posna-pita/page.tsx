import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

const title = "Post: malo istorije, malo mudrosti i jedna dobra pita";
const description =
  "Od kada se posti, koja su četiri velika posta i kako se posti Božićni post. A na našem stolu: posna domaća pita sa pečurkama ili krompirom.";

// Primarna ključna reč: "posna pita"
export const metadata: Metadata = {
  alternates: { canonical: "/blog/post-i-posna-pita/" },
  title: "Post i posna pita: istorija i pravila posta",
  description,
  openGraph: {
    title,
    description,
    locale: "sr_RS",
    type: "article",
    images: ["/blog/domaca-pita-posna.jpg"],
  },
};

const h2 = "mt-10 font-display text-2xl text-wine";
const p = "mt-3 text-ink-soft leading-relaxed";
const link =
  "text-wine underline decoration-gold underline-offset-4 hover:text-gold";

export default function Post() {
  return (
    <PageShell>
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">
        Boemske priče
      </p>
      <h1 className="font-display text-4xl text-wine sm:text-5xl">{title}</h1>
      <div className="rule-gold my-6 max-w-xs" />

      <figure className="mb-8">
        <img
          src="/blog/domaca-pita-posna.jpg"
          alt="Domaća pita na drvenoj dasci, uz natpis: imamo i posnu, sa pečurkama ili krompirom"
          width={1200}
          height={900}
          className="h-auto w-full rounded-sm"
        />
        <figcaption className="mt-3 text-sm text-ink-soft">
          Naša domaća pita. Posnu pravimo sa pečurkama ili krompirom.
        </figcaption>
      </figure>

      <p className="text-ink-soft leading-relaxed">
        Post je mnogo stariji od svake kafane, pa i od svakog jelovnika. Sveti
        Vasilije Veliki je još u četvrtom veku pisao da je star koliko i
        čovečanstvo. Prva zapovest u raju, da se ne jede sa jednog drveta, za
        njega je već bila post.
      </p>

      <h2 className={h2}>Od kada se posti</h2>
      <p className={p}>
        U Starom zavetu Mojsije na Sinaju provodi četrdeset dana bez hleba i
        vode. U Jevanđelju po Mateju Hristos četrdeset dana posti u pustinji.
        Zato se broj četrdeset tako često vezuje za post.
      </p>
      <p className={p}>
        I prvi hrišćani su postili. Didahi, jedan od najstarijih hrišćanskih
        spisa van Novog zaveta, već pominje post sredom i petkom. Ta dva dana
        ostala su do danas: sreda kao sećanje na Judinu izdaju, petak na
        Hristovo raspeće.
      </p>

      <h2 className={h2}>Četiri velika posta</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-soft leading-relaxed marker:text-gold">
        <li>
          <strong className="text-wine">Vaskršnji</strong>, najduži: 48 dana,
          zajedno sa Strasnom sedmicom.
        </li>
        <li>
          <strong className="text-wine">Petrovski</strong>, od ponedeljka, osam
          dana posle Duhova, do Petrovdana. Svake godine traje drugačije.
        </li>
        <li>
          <strong className="text-wine">Gospojinski</strong>, od 14. do 27.
          avgusta.
        </li>
        <li>
          <strong className="text-wine">Božićni</strong>, od 28. novembra do 6.
          januara, četrdeset dana.
        </li>
      </ul>
      <p className={p}>
        Božićni post nije oduvek bio isti za sve. U Vizantiji su četrdeset dana
        postili monasi, dok je za ostale vernike dugo važilo pet dana pred
        praznik. Četrdeset dana za sve postalo je opšte pravilo tek u 13. i 14.
        veku.
      </p>

      <h2 className={h2}>Kako se posti</h2>
      <p className={p}>
        Na posnoj trpezi nema mesa, jaja ni mlečnih proizvoda. Post „na vodi“
        znači da se jede bez ulja, a „na ulju“ da je ulje dozvoljeno. U
        Božićnom postu sredom i petkom posti se na vodi, utorkom i četvrtkom na
        ulju, a vikendom je dozvoljena i riba, osim pred sam Božić. Za
        ponedeljak se praksa razlikuje, pa je najbolje pitati svog sveštenika.
      </p>
      <p className={p}>
        Staro crkveno pravilo izuzima one koje u postu sprečava bolest ili
        slabost.
      </p>

      <h2 className={h2}>Post nije samo tanjir</h2>
      <p className={p}>
        Sveti Vasilije kaže da se korist od posta ne meri samo hranom. Pravi
        post je udaljavanje od zla: obuzdati jezik i bes, oprostiti bližnjem. A
        Hristos u Jevanđelju traži da onaj ko posti ne bude namršten i da to ne
        radi da bi ga ljudi videli.
      </p>

      <h2 className={h2}>A na našem stolu</h2>
      <p className={p}>
        Neke stvari ne treba komplikovati: domaće, ručno razvučeno testo i
        hrskave kore. Našu domaću pitu pravimo i posnu,{" "}
        <strong className="text-wine">
          sa pečurkama ili sa krompirom
        </strong>
        , i mi, neskromno, mislimo da su obe fenomenalne.
      </p>
      <p className={p}>
        U pitu ide ulje, pa je birajte za dane kada je ulje dozvoljeno.
      </p>
      <p className={p}>
        Svratite u Kuću Boema i ostanite malo duže. Svima koji poste, želimo
        miran i blagosloven post.
      </p>

      <p className="mt-8 text-ink-soft">
        Pogledajte sva{" "}
        <Link href="/posna-hrana/" className={link}>
          posna jela i cene
        </Link>
        ,{" "}
        <Link href="/jelovnik/" className={link}>
          jelovnik
        </Link>
        ,{" "}
        <Link href="/slave/" className={link}>
          slave
        </Link>{" "}
        ili{" "}
        <Link href="/rezervacije/" className={link}>
          rezervišite sto
        </Link>
        .
      </p>
    </PageShell>
  );
}

import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";

// Display serif for headings, clean sans for body.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  // Apsolutna osnova za OG slike i linkove pri deljenju.
  metadataBase: new URL("https://kucaboema.rs"),
  // Potvrda vlasništva za Bing Webmaster Tools — ne brisati.
  verification: { other: { "msvalidate.01": "F2CF6C55D2B3BCF0212F218A4802A933" } },
  // Title ≤60: ime na početku, pa "restoran i kafana u Rakovici".
  title: {
    default: "Kuća Boema — restoran i kafana u Rakovici, Beograd",
    template: "%s — Kuća Boema",
  },
  // Description ≤155, sa primarnom ključnom reči i USP-om.
  description:
    "Kuća Boema, restoran i kafana u Rakovici, Beograd: domaća kuhinja, praseće bajadere bez kostiju, vruće oko 15h (osim ponedeljka), i živa muzika.",
  keywords: [
    "kafana Kuća Boema",
    "Kuća Boema Beograd",
    "kafana Rakovica",
    "restoran Rakovica",
    "boemska kafana Beograd",
    "restoran domaće kuhinje Beograd",
    "restoran srpska kuhinja Beograd",
    "porodični restoran Beograd",
    "restoran roštilj i pečenje",
    "restoran za slavu Beograd",
    "restoran sa baštom Beograd",
    "pečenje za poneti Beograd",
    "kafana sa živom muzikom Beograd",
    "praseće pečenje bez kostiju",
  ],
  openGraph: {
    title: "Kuća Boema — restoran i kafana u Rakovici, Beograd",
    description:
      "Restoran i kafana u Rakovici: domaća kuhinja, praseće bajadere bez kostiju, vruće oko 15h svakog dana osim ponedeljka, i živa muzika. Hasanaginice 8a.",
    locale: "sr_RS",
    type: "website",
    images: ["/logo/og.jpg"],
  },
};

// JSON-LD za Google (Restaurant/LocalBusiness rich results).
const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": ["Restaurant", "LocalBusiness"],
  name: "Kuća Boema",
  alternateName: ["Restoran Kuća Boema", "Kafana Kuća Boema"],
  description:
    "Restoran i boemska kafana u Rakovici, Beograd — domaća kuhinja, praseće bajadere (pečenje bez kostiju) i živa muzika.",
  servesCuisine: "Serbian",
  image: "https://kucaboema.rs/logo/og.jpg",
  telephone: site.phone.tel,
  email: site.email,
  // Drugi broj (fiksni) — isti kao na strani Kontakt.
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+381605009551",
      contactType: "customer service",
      availableLanguage: ["sr", "en"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+381113592765",
      contactType: "customer service",
      availableLanguage: ["sr"],
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.district,
    addressRegion: site.address.city,
    postalCode: site.address.postalCode,
    addressCountry: "RS",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 44.7569016,
    longitude: 20.4564398,
  },
  hasMap: "https://maps.app.goo.gl/LbJMdimcwjd8ATsN8",
  // Precizan format radnog vremena (ponedeljak izostavljen = zatvoreno)
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "23:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "20:00",
    },
  ],
  acceptsReservations: "https://kucaboema.rs/rezervacije/",
  potentialAction: {
    "@type": "ReserveAction",
    target: "https://kucaboema.rs/rezervacije/",
  },
  // Unutra oko 80 gostiju; bašta (oko 30) je opisana u amenityFeature.
  maximumAttendeeCapacity: site.capacity.inside,
  amenityFeature: [
    ["Bašta, oko 30 mesta (sedenje napolju)", true],
    ["Dve povezane sale unutra, oko 80 mesta", true],
    ["Stolovi se spajaju za veliko društvo", true],
    ["Mirniji stolovi, dalje od muzike (na zahtev pri rezervaciji)", true],
    ["Stolice za decu", true],
    ["Besplatan Wi-Fi", true],
    ["Psi su dobrodošli", true],
    ["Parking na ulici: 6–7 mesta ispred kafane i javni parking u okolini", true],
    ["Privatan parking (mesto se ne može rezervisati)", false],
    ["Naručivanje za poneti", true],
    ["Dostava", false],
  ].map(([name, value]) => ({
    "@type": "LocationFeatureSpecification",
    name,
    value,
  })),
  paymentAccepted: "Kartice",
  currenciesAccepted: "RSD",
  priceRange: "$$",
  url: "https://kucaboema.rs/",
  hasMenu: "https://kucaboema.rs/jelovnik/",
  // Svi zvanični profili — dodati TripAdvisor i Facebook kad budu otvoreni.
  sameAs: [
    "https://www.instagram.com/kucaboema/",
    "https://maps.app.goo.gl/LbJMdimcwjd8ATsN8",
  ],
};

// Cloudflare Web Analytics — statistika poseta (bez kolačića, bez banera).
// Kada vlasnik napravi nalog na cloudflare.com i doda sajt, ovde se upiše
// token iz njihovog snippet-a i analitika kreće. Prazan token = ništa se ne učitava.
const CF_ANALYTICS_TOKEN = "329dbdd13020451daa99768d651318ae";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sr"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
        {children}
        {CF_ANALYTICS_TOKEN && (
          <script
            type="module"
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: CF_ANALYTICS_TOKEN })}
          />
        )}
      </body>
    </html>
  );
}

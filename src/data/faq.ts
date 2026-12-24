// Česta pitanja — jedan izvor za vidljiv tekst i za FAQPage JSON-LD,
// na srpskom i engleskom. Činjenice dolaze iz src/data/site.ts.
// Engleska lista mora da ima iste podatke kao srpska.

import { facts, site } from "./site";

export type FaqItem = {
  q: string;
  a: string;
  link?: { href: string; label: string };
};

const sr = facts.sr;
const en = facts.en;

export const faq: FaqItem[] = [
  {
    q: "Gde se nalazi Kuća Boema?",
    a: `U ulici Hasanaginice 8a, u Rakovici, 11090 Beograd. Nalazimo se u Rakovici, a ne u Beogradu na vodi.`,
    link: { href: site.maps, label: "Otvorite u Google Mapama" },
  },
  {
    q: "Da li je Kuća Boema restoran ili kafana?",
    a: "I jedno i drugo. Preko dana smo restoran domaće srpske kuhinje u Rakovici, a četvrtkom i petkom uveče i kafana sa živom muzikom.",
  },
  {
    q: "Koje je radno vreme?",
    a: "Radimo od utorka do subote od 09:00 do 23:00, a nedeljom od 10:00 do 20:00. Ponedeljkom ne radimo.",
  },
  {
    q: "Šta je specijalitet kuće?",
    a: `Praseće bajadere, pečenje bez kostiju. Prase se prvo otkosti, pa se peče. Vruće je ${sr.roastHot}. Cena: ${sr.roastPrice}.`,
  },
  {
    q: "Zašto je pečenje bez kostiju skuplje po kilogramu?",
    a: sr.roastWhyPrice,
  },
  {
    q: "Šta mogu da jedem pre 15h, kad praseće još nije gotovo?",
    a: "Gotova jela i roštilj sa jelovnika: na primer pasulj, gulaš, mućkalicu, punjene paprike, ćevape ili pljeskavicu. Ujutru služimo i doručak.",
    link: { href: "/jelovnik/", label: "Pogledajte jelovnik" },
  },
  {
    q: "Šta još ima na jelovniku?",
    a: "Kuvamo domaću, tradicionalnu srpsku hranu. Sa roštilja: ćevapi, pljeskavice, rolovana vešalica i mešano meso. Gotova jela: sarme, mućkalica, juneći gulaš, prebranac, punjene paprike i čorbast pasulj. Tu su i teletina ispod sača, jagnjeće pečenje, Karađorđeva šnicla, teleća čorba, domaća pita, kajmak, pršuta, kulen i čvarci, riba, domaće salate i domaći dezerti.",
  },
  {
    q: "Da li služite doručak?",
    a: "Da. Za doručak imamo uštipke, domaću pitu, kačamak, omlet i jaja sa kobasicom.",
  },
  {
    q: "Da li imate posna jela?",
    a: "Da. Posna pita sa pečurkama (preporuka kuće), posna pita sa krompirom, posni uštipci sa ajvarom ili džemom i lignje na žaru. U dane kada je riba dozvoljena, tu je i riba.",
    link: { href: "/posna-hrana/", label: "Posna hrana" },
  },
  {
    q: "Da li imate živu muziku?",
    a: `Da. ${sr.music}`,
  },
  {
    q: "Koliko gostiju može da stane?",
    a: sr.capacity,
  },
  {
    q: "Da li veliko društvo može da sedi za jednim stolom?",
    a: `Može. ${sr.tables} ${sr.bigGroups}`,
  },
  {
    q: "Da li ima mirnijih stolova, dalje od muzike?",
    a: `Ima. ${sr.quietTables} Muzika je samo četvrtkom i petkom uveče.`,
  },
  {
    q: "Da li je zgodno za decu i starije?",
    a: "Jeste. Imamo stolice za decu i mirnije stolove, dalje od muzike. Kad je lepo vreme, tu je i bašta. Preko dana je mirnije, jer je muzika samo četvrtkom i petkom uveče.",
    link: { href: "/porodicni-rucak/", label: "Porodični ručak" },
  },
  {
    q: "Da li mogu da dovedem psa?",
    a: "Možete, psi su dobrodošli. Napišite to u napomeni pri rezervaciji.",
  },
  {
    q: "Da li primate kartice i imate li Wi-Fi?",
    a: "Primamo kartice i imamo besplatan Wi-Fi.",
  },
  {
    q: "Kako da rezervišem sto?",
    a: "Preko online forme na kucaboema.rs/rezervacije. Potreban je samo minut.",
    link: { href: "/rezervacije/", label: "Otvorite formu za rezervaciju" },
  },
  {
    q: "Kako dobijam potvrdu rezervacije?",
    a: sr.confirmation,
  },
  {
    q: "Da li mogu da naručim hranu za poneti?",
    a: `${sr.takeaway} Pozovite ${site.phone.display}. Pečenje ide i na kilo.`,
  },
  {
    q: "Da li organizujete slave, rođendane i krštenja?",
    a: `Da. Primamo do 80 gostiju, a proslava može biti i zatvorena, samo za vaše društvo. Meni slažemo po dogovoru, mrsni ili posni. ${sr.bigGroups}`,
    link: { href: "/proslave/", label: "Proslave" },
  },
  {
    q: "Da li ima parkinga?",
    a: sr.parking,
  },
  {
    q: "Da li imate baštu?",
    a: "Imamo. Kad je lepo vreme, u bašti ima mesta za oko 30 gostiju.",
  },
];

export const faqEn: FaqItem[] = [
  {
    q: "Where is Kuća Boema?",
    a: "At Hasanaginice 8a, in Rakovica, 11090 Belgrade, Serbia. We are in the Rakovica district, not in Belgrade Waterfront.",
    link: { href: site.maps, label: "Open in Google Maps" },
  },
  {
    q: "Is Kuća Boema a restaurant or a kafana?",
    a: "Both. By day we are a restaurant of home-style Serbian food in Rakovica, and on Thursday and Friday evenings a kafana with live music.",
  },
  {
    q: "What are the opening hours?",
    a: "Tuesday to Saturday 09:00–23:00, Sunday 10:00–20:00. Closed on Mondays.",
  },
  {
    q: "What is the house specialty?",
    a: `Praseće bajadere, boneless roast pork. The pig is deboned first and then roasted. It is hot ${en.roastHot}. Price: ${en.roastPrice}.`,
  },
  {
    q: "Why does boneless roast pork cost more per kilo?",
    a: en.roastWhyPrice,
  },
  {
    q: "What can I eat before 15:00, when the roast pork is not ready yet?",
    a: "Home-cooked dishes and grill from the menu: for example bean stew, goulash, mućkalica, stuffed peppers, ćevapi or pljeskavica. In the morning we also serve breakfast.",
    link: { href: "/en/menu/", label: "See the menu" },
  },
  {
    q: "What else is on the menu?",
    a: "Traditional Serbian home cooking. From the grill: ćevapi, pljeskavica, rolled pork loin (vešalica) and mixed grill. Home-cooked dishes: sarma, mućkalica, beef goulash, prebranac, stuffed peppers and bean stew. Also veal baked under the bell, roast lamb, Karađorđeva schnitzel, veal soup, homemade pie, kajmak, prosciutto, kulen, čvarci, fish, salads and homemade desserts.",
  },
  {
    q: "Do you serve breakfast?",
    a: "Yes. For breakfast we have uštipci (fried dough), homemade pie, kačamak, omelettes and eggs with sausage.",
  },
  {
    q: "Do you have fasting (posno) dishes?",
    a: "Yes. Fasting pie with mushrooms (house recommendation), fasting pie with potatoes, fasting uštipci with ajvar or jam, and grilled squid. On days when fish is allowed, there is fish too.",
    link: { href: "/en/menu/#posna-jela", label: "Fasting dishes on the menu" },
  },
  {
    q: "Is there live music?",
    a: `Yes. ${en.music}`,
  },
  {
    q: "How many guests can you seat?",
    a: en.capacity,
  },
  {
    q: "Can a large group sit at one table?",
    a: `Yes. ${en.tables} ${en.bigGroups}`,
  },
  {
    q: "Do you have quieter tables, away from the music?",
    a: `Yes. ${en.quietTables} There is music only on Thursday and Friday evenings.`,
  },
  {
    q: "Is it suitable for children and older guests?",
    a: "Yes. We have high chairs for children and quieter tables away from the music. In good weather there is the garden. Daytime is quieter, as music is only on Thursday and Friday evenings.",
    link: { href: "/en/family-lunch/", label: "Family lunch" },
  },
  {
    q: "Can I bring my dog?",
    a: "Yes, dogs are welcome. Please mention it in the note when you book.",
  },
  {
    q: "Do you take cards and have Wi-Fi?",
    a: "We take cards and have free Wi-Fi.",
  },
  {
    q: "How do I book a table?",
    a: "With the online form at kucaboema.rs/en/reservations. It takes about a minute.",
    link: { href: "/en/reservations/", label: "Open the booking form" },
  },
  {
    q: "How do I get my booking confirmed?",
    a: en.confirmation,
  },
  {
    q: "Can I order takeaway?",
    a: `${en.takeaway} Call ${site.phone.intl}. Roast pork is also sold by the kilo.`,
  },
  {
    q: "Do you host slava, birthdays and christenings?",
    a: `Yes. We seat up to 80 guests, and the event can also be private, just for your group. The menu is agreed with you, regular or fasting. ${en.bigGroups}`,
    link: { href: "/en/celebrations/", label: "Celebrations" },
  },
  {
    q: "Is there parking?",
    a: en.parking,
  },
  {
    q: "Do you have a garden?",
    a: "Yes. In good weather the garden seats about 30 guests.",
  },
];

/** FAQPage JSON-LD — isti tekst kao na strani. */
export function faqSchema(items: FaqItem[], lang: "sr" | "en") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

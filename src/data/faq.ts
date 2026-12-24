// Česta pitanja — jedan izvor za vidljivu sekciju na početnoj strani
// i za FAQPage JSON-LD (Google + AI asistenti čitaju isti tekst).
// Menjati samo uz proverene podatke (radno vreme, telefoni, muzika).

export type FaqItem = {
  q: string;
  a: string;
  link?: { href: string; label: string };
};

export const faq: FaqItem[] = [
  {
    q: "Gde se nalazi Kuća Boema?",
    a: "Kuća Boema se nalazi u ulici Hasanaginice 8a, u Rakovici, u Beogradu.",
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
    a: "Naš specijalitet je praseće pečenje bez kosti. Sveže i vruće je svakog dana oko 15h.",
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
    q: "Da li imate živu muziku?",
    a: "Da. Četvrtkom od 19h sviraju tamburaši, a petkom od 20h je živa muzika — klavijature, pevač i pevačica.",
  },
  {
    q: "Kako da rezervišem sto?",
    a: "Rezervišite online, preko forme na kucaboema.rs/rezervacije. Potreban je samo minut.",
    link: { href: "/rezervacije/", label: "Otvorite formu za rezervaciju" },
  },
  {
    q: "Da li mogu da naručim hranu za poneti?",
    a: "Da. Sva jela, pa i pečenje za slavu, možete naručiti za poneti. Pozovite unapred na 060 500 9551.",
  },
  {
    q: "Da li organizujete slave, rođendane i krštenja?",
    a: "Da. Organizujemo slave, rođendane, krštenja i porodične ručkove, i za veća društva. Meni slažemo po dogovoru, a po potrebi spremamo i posnu trpezu.",
  },
  {
    q: "Da li ima parkinga?",
    a: "Da. Javnog parkinga oko kafane ima sasvim dovoljno.",
  },
  {
    q: "Da li imate baštu?",
    a: "Da. Kad je lepo vreme, možete sedeti u našoj bašti.",
  },
];

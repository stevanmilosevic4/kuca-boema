// Tačni podaci o Kući Boema — JEDAN izvor za ceo sajt.
// Strane, česta pitanja i strukturirani podaci (schema) čitaju odavde,
// pa se isti podatak nigde ne razlikuje. Menjati samo proverene podatke.

export const site = {
  name: "Kuća Boema",
  url: "https://kucaboema.rs",
  email: "office@kucaboema.rs",
  phone: { display: "060 500 9551", intl: "+381 60 500 9551", tel: "+381605009551" },
  landline: { display: "011 / 359 2765", intl: "+381 11 359 2765", tel: "+381113592765" },
  address: {
    street: "Hasanaginice 8a",
    district: "Rakovica",
    city: "Beograd",
    cityEn: "Belgrade",
    postalCode: "11090",
  },
  maps: "https://maps.app.goo.gl/LbJMdimcwjd8ATsN8",
  capacity: { inside: 80, garden: 30 },
  roastPricePerKg: "4.400",
  roastPricePer100g: "440",
} as const;

export type Lang = "sr" | "en";

// Kratki tekstovi koji se ponavljaju na više strana.
export const facts = {
  sr: {
    address: "Hasanaginice 8a, Rakovica, 11090 Beograd",
    hours: "Utorak–subota 09–23h, nedelja 10–20h. Ponedeljkom ne radimo.",
    roastHot: "oko 15h, svakog dana osim ponedeljka",
    roastPrice: "4.400 dinara za 1 kg, bez kostiju (100 g = 440 dinara)",
    roastWhyPrice:
      "Prase se prvo otkosti, pa se peče. Kosti se ne plaćaju, zato je kilogram skuplji od pečenja sa kostima.",
    parking:
      "Ispred kafane ima mesta za 6–7 automobila, a u okolini dosta javnog parkinga, i preko puta. Privatan parking nemamo, pa mesto ne može da se rezerviše.",
    parkingShort:
      "Ispred kafane staje 6–7 automobila, a u okolini ima dosta javnog parkinga, i preko puta.",
    capacity:
      "Unutra staje oko 80 gostiju, u dve povezane sale, a u bašti oko 30.",
    tables:
      "Stolove spajamo, pa i veliko društvo može da sedi za jednim stolom.",
    quietTables:
      "Imamo mirnijih stolova, dalje od muzike. Napišite to u napomeni pri rezervaciji.",
    music:
      "Četvrtkom od 19h sviraju tamburaši, a petkom od 20h klavijature, pevač i pevačica. Ostalim danima nema redovnog programa.",
    confirmation:
      "Rezervacija se ne potvrđuje automatski. Potvrdu vam šaljemo porukom ili vas zovemo.",
    bigGroups: "Za više od 15 osoba meni dogovaramo telefonom.",
    roastReserve:
      "Ako želite pečenje, napišite to u napomeni pri rezervaciji stola.",
    fastingList:
      "posna pita sa pečurkama (preporuka kuće) i sa krompirom, posni uštipci sa ajvarom ili džemom, lignje na žaru, prebranac, pečurke na žaru, grilovano povrće i salate bez sira i pavlake",
    takeaway: "Dostavu nemamo. Sva jela možete poneti, uz poziv unapred.",
    amenities:
      "Primamo kartice, imamo besplatan Wi-Fi i stolice za decu. Psi su dobrodošli.",
  },
  en: {
    address: "Hasanaginice 8a, Rakovica, 11090 Belgrade, Serbia",
    hours: "Tuesday–Saturday 09:00–23:00, Sunday 10:00–20:00. Closed on Mondays.",
    roastHot: "around 15:00, every day except Monday",
    roastPrice: "4,400 dinars per 1 kg, boneless (100 g = 440 dinars)",
    roastWhyPrice:
      "The pig is deboned first and then roasted. You don't pay for bones, so a kilo costs more than roast pork with the bone in.",
    parking:
      "There is room for 6–7 cars in front of the restaurant and plenty of public parking nearby, including across the street. We have no private parking, so a space cannot be reserved.",
    parkingShort:
      "6–7 cars fit in front of the restaurant, and there is plenty of public parking nearby, including across the street.",
    capacity:
      "Inside we seat about 80 guests in two connected rooms, and about 30 in the garden.",
    tables: "We join tables, so a large group can sit together at one table.",
    quietTables:
      "We have quieter tables, away from the music. Just mention it in the note when you book.",
    music:
      "Tamburica players on Thursdays from 19:00. On Fridays from 20:00, a keyboard player with a male and a female singer. No regular programme on other days.",
    confirmation:
      "Bookings are not confirmed automatically. We confirm by message or by phone.",
    bigGroups: "For more than 15 guests, we agree the menu by phone.",
    roastReserve:
      "If you want roast pork, mention it in the note when you book a table.",
    fastingList:
      "fasting pie with mushrooms (house recommendation) or potatoes, fasting uštipci with ajvar or jam, grilled squid, prebranac (baked beans), grilled mushrooms, grilled vegetables and salads without cheese or sour cream",
    takeaway: "We don't deliver. Every dish can be taken away if you call ahead.",
    amenities:
      "We take cards and have free Wi-Fi and high chairs for children. Dogs are welcome.",
  },
} as const;

// Proslave: šta je potvrđeno (cena po osobi i kapara se dogovaraju telefonom).
export const celebrations = {
  sr: {
    rows: [
      ["Unutra", "do oko 80 gostiju, dve povezane sale"],
      ["Bašta", "oko 30 gostiju"],
      ["Zatvorena proslava", "moguća, samo za vaše društvo, do 80 gostiju"],
      ["Stolovi", "spajaju se, i veliko društvo sedi za jednim stolom"],
      ["Deca", "imamo stolice za decu"],
      ["Meni", "po dogovoru, mrsni ili posni"],
      ["Muzika", "petkom od 20h, uračunata u cenu"],
      ["Cena", "pozovite nas radi dogovora"],
    ],
  },
  en: {
    rows: [
      ["Inside", "up to about 80 guests, two connected rooms"],
      ["Garden", "about 30 guests"],
      ["Private event", "possible, just for your group, up to 80 guests"],
      ["Tables", "joined, so a large group sits at one table"],
      ["Children", "high chairs available"],
      ["Menu", "agreed with you, regular or fasting (posno)"],
      ["Music", "Fridays from 20:00, included in the price"],
      ["Price", "please call us to agree on it"],
    ],
  },
} as const;

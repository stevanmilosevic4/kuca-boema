// English names for the menu (src/data/menu.ts).
// Prices and the list of dishes always come from menu.ts — this file only
// translates. A dish with no entry here is shown under its Serbian name,
// so a new dish added to menu.ts appears on the English menu right away.

import type { MenuItem } from "./menu";

export const categoryEn: Record<string, string> = {
  pecenje: "Roast meat ★",
  dorucak: "Breakfast",
  "hladna-predjela": "Cold starters",
  "topla-predjela": "Warm starters",
  corbe: "Soups",
  rostilj: "From the grill",
  "po-porudzbini": "Made to order",
  "gotova-jela": "Home-cooked dishes",
  "zimska-jela": "Winter home-cooked dishes",
  riba: "Fish",
  salate: "Salads",
  peciva: "Bread",
  dodaci: "Extras",
  dezerti: "Desserts",
  kafa: "Coffee",
  sokovi: "Soft drinks",
  "cedjeni-sokovi": "Fresh juices",
  vode: "Water",
  zestina: "Spirits",
  piva: "Beer",
  "bela-vina": "White wine",
  "roze-vina": "Rosé wine",
  "crna-vina": "Red wine",
};

type En = { name: string; description?: string; note?: string };

// Key: the Serbian name without its trailing size ("300 g", "0,25 l").
const itemEn: Record<string, En> = {
  "Praseće bajadere bez kostiju": {
    name: "Praseće bajadere, boneless roast pork",
    description:
      "1 kg, boneless · 100 g = 440 dinars. Our signature dish, hot at around 15:00, every day except Monday",
  },
  "Teletina ispod sača": { name: "Veal baked under the bell (ispod sača)" },
  "Jagnjeće pečenje": { name: "Roast lamb" },

  "Uštipci slani": {
    name: "Savoury uštipci (fried dough)",
    description: "with kajmak, ajvar and cheese",
    note: "Fasting (posno) with ajvar. Kajmak and cheese are not.",
  },
  "Uštipci slatki": {
    name: "Sweet uštipci (fried dough)",
    description: "with jam or chocolate spread",
    note: "Fasting (posno) with jam. Chocolate spread is not.",
  },
  "Posna pita sa pečurkama": {
    name: "Fasting pie with mushrooms (posna pita)",
    description: "made with oil",
  },
  "Posna pita sa krompirom": {
    name: "Fasting pie with potatoes (posna pita)",
    description: "made with oil",
  },
  "Domaća pita": {
    name: "Homemade pie",
    description: "cheese, or cheese and greens",
  },
  "Omlet po želji": { name: "Omelette of your choice" },
  "Jaja na oko sa kobasicom": { name: "Fried eggs with sausage" },
  Kačamak: { name: "Kačamak (cornmeal porridge)" },

  Kajmak: { name: "Kajmak (clotted cream)" },
  "Stari sir": { name: "Aged cheese" },
  "Sir Torotan": { name: "Torotan cheese" },
  "Goveđa pršuta": { name: "Beef prosciutto" },
  "Njeguška pršuta": { name: "Njeguši prosciutto" },
  Kulen: { name: "Kulen (spicy cured sausage)" },
  Pečenica: { name: "Smoked pork loin (pečenica)" },
  "Suvi svinjski vrat": { name: "Dry-cured pork neck" },
  Čvarci: { name: "Čvarci (pork cracklings)" },
  Stelja: { name: "Stelja (dry-cured mutton)" },
  "Daska za 2 osobe": { name: "Cold platter for two" },
  "Tatar biftek": { name: "Steak tartare" },

  "Grilovani sir": { name: "Grilled cheese" },
  "Pohovani kačkavalj": { name: "Breaded fried cheese" },
  "Pečurke na žaru": { name: "Grilled mushrooms" },
  "Grilovano povrće": { name: "Grilled vegetables" },

  "Teleća čorba": { name: "Veal soup (čorba)" },
  "Domaća supa": { name: "Homemade soup" },

  Ćevapi: {
    name: "Ćevapi (grilled minced-meat rolls)",
    description: "grilled, 300 g · also available with kajmak",
  },
  Pljeskavica: {
    name: "Pljeskavica (Serbian burger patty)",
    description: "grilled, 300 g · also available with kajmak",
  },
  "Ćevapi na kajmaku": { name: "Ćevapi with kajmak" },
  "Pljeskavica na kajmaku": { name: "Pljeskavica with kajmak" },
  "Dimljene kobasice": { name: "Smoked sausages" },
  "Boemski ražnjić": { name: "Boema skewer" },
  "Džigerica na žaru": { name: "Grilled liver" },
  "Gurmanska pljeskavica": { name: "Gurmanska pljeskavica (gourmet patty)" },
  "Leskovački uštipci": { name: "Leskovac-style meat bites (uštipci)" },
  "Svinjski vrat": { name: "Pork neck" },
  "Svinjski file u pacu": { name: "Marinated pork fillet" },
  "Rolovana vešalica": { name: "Rolled pork loin (vešalica)" },
  "Pileći file": { name: "Chicken fillet" },
  "Mešano meso": { name: "Mixed grill" },

  "Svinjski file u sosu": { name: "Pork fillet in sauce" },
  "Svinjski medaljoni u sosu": { name: "Pork medallions in sauce" },
  "Pileći file u sosu": { name: "Chicken fillet in sauce" },
  "Karađorđeva šnicla": { name: "Karađorđeva schnitzel (rolled and breaded)" },
  "Jelo šefa kuhinje": { name: "Chef's special" },
  "Bečka šnicla": { name: "Wiener schnitzel" },
  Biftek: { name: "Beef fillet steak" },

  "Čorbast pasulj": { name: "Bean stew" },
  "Juneći gulaš": { name: "Beef goulash" },
  Mućkalica: { name: "Mućkalica (pork and pepper stew)" },
  Prebranac: { name: "Prebranac (baked beans)" },
  "Punjene paprike": { name: "Stuffed peppers" },
  "Sarmice od zelja": { name: "Stuffed chard rolls (sarmice)" },

  Sarme: { name: "Sarma (stuffed cabbage rolls)" },
  "Dimljena butkica u kupusu": { name: "Smoked pork knuckle with cabbage" },
  Podvarak: { name: "Podvarak (baked sauerkraut)" },
  "Svadbarski kupus": { name: "Wedding cabbage (slow-cooked with meat)" },

  "File dimljene pastrmke": { name: "Smoked trout fillet" },
  "Lignje na žaru": { name: "Grilled squid" },
  "File lososa": { name: "Salmon fillet" },
  "Morska riba": { name: "Sea fish" },

  "Čeri paprike punjene sirom": { name: "Cherry peppers stuffed with cheese" },
  "Paprika u pavlaci": { name: "Peppers in sour cream" },
  Paradajz: { name: "Tomato salad" },
  "Paradajz sa sirom": { name: "Tomato salad with cheese" },
  Krastavac: { name: "Cucumber salad" },
  Srpska: { name: "Serbian salad" },
  Šopska: { name: "Šopska salad" },
  "Grčka salata": { name: "Greek salad" },
  "Prolećna salata": { name: "Spring salad" },
  "Zelena salata": { name: "Lettuce" },
  "Kupus salata": { name: "Cabbage salad" },
  "Pečena paprika": { name: "Roasted peppers" },
  "Sveža ljuta paprika": { name: "Fresh hot pepper" },
  "Pečena ljuta paprika": { name: "Roasted hot pepper" },
  "Mladi luk": { name: "Spring onions" },
  "Moravska salata": { name: "Moravska salad" },
  "Kiseli kupus": { name: "Sauerkraut" },
  Turšija: { name: "Pickled vegetables (turšija)" },
  Ren: { name: "Horseradish" },

  "Domaći hleb": { name: "Homemade bread" },
  Lepinja: { name: "Lepinja (flatbread)" },
  Projice: { name: "Projice (small cornbreads)" },

  "Kiselo mleko": { name: "Sour milk (thick yoghurt)" },
  "Sos po izboru": { name: "Sauce of your choice" },

  Oblande: { name: "Oblande (wafer cake)" },
  Bajadere: { name: "Bajadere (nougat sweets)" },
  "Domaće palačinke": { name: "Homemade pancakes (crêpes)" },
  "Sladoled kugla": { name: "Ice cream, one scoop" },

  Espreso: { name: "Espresso" },
  "Espreso sa mlekom": { name: "Espresso with milk" },
  Kapućino: { name: "Cappuccino" },
  "Domaća kafa": { name: "Serbian coffee" },
  "Nes kafa": { name: "Instant coffee" },

  "Pepsi maks": { name: "Pepsi Max" },
  "Everes biter": { name: "Evervess Bitter Lemon" },
  "Everes tonik": { name: "Evervess Tonic" },
  "Gusto jabuka": { name: "Gusto apple juice" },
  "Gusto breskva": { name: "Gusto peach juice" },
  "Gusto narandža": { name: "Gusto orange juice" },
  "Gusto jagoda": { name: "Gusto strawberry juice" },
  "Gusto borovnica": { name: "Gusto blueberry juice" },

  Limunada: { name: "Lemonade" },
  "Ceđena pomorandža": { name: "Fresh orange juice" },
  "Ceđeni miks": { name: "Fresh mixed juice" },

  Soda: { name: "Soda water" },
  "Knjaz Miloš": { name: "Knjaz Miloš sparkling mineral water" },
  "Akva Viva": { name: "Aqua Viva still water" },

  Vinjak: { name: "Vinjak (Serbian brandy)" },
  "Vinjak petica": { name: "Vinjak 5 (aged Serbian brandy)" },
  Džin: { name: "Gin" },
  Pelinkovac: { name: "Pelinkovac (herbal liqueur)" },
  Votka: { name: "Vodka" },
  Jeger: { name: "Jägermeister" },
  Lincura: { name: "Lincura (gentian liqueur)" },
  Džejmison: { name: "Jameson" },
  Balantajn: { name: "Ballantine's" },
  "Džoni Voker crveni": { name: "Johnnie Walker Red Label" },
  "Džoni Voker crni": { name: "Johnnie Walker Black Label" },
  "Džek Denijels": { name: "Jack Daniel's" },
  Čivas: { name: "Chivas Regal" },
  Loza: { name: "Loza (grape brandy)" },
  "Viljamovka Takovo": { name: "Viljamovka Takovo (pear brandy)" },
  "Rakija Potpis šljiva": { name: "Rakija Potpis, plum" },
  "Rakija Potpis kajsija": { name: "Rakija Potpis, apricot" },
  "Rakija Potpis dunja": { name: "Rakija Potpis, quince" },
  "Rakija Potpis medovača": { name: "Rakija Potpis, honey" },
  "Rakija od maline": { name: "Raspberry rakija" },
  "Rakija Srpska Trojka šljiva": { name: "Rakija Srpska Trojka, plum" },

  Hajneken: { name: "Heineken" },
  "Lav premijum": { name: "Lav Premium" },
  Blank: { name: "1664 Blanc" },
  "Točeno Lav premijum": { name: "Lav Premium, draught" },
  "Točeno Karlzberg": { name: "Carlsberg, draught" },

  "Rajnski rizling Galot": { name: "Rhine Riesling Galot" },
  "Suvinjon blank Đorđević": { name: "Sauvignon Blanc Đorđević" },
  "Frug Šardone": { name: "Frug Chardonnay" },
  "Frug Suvinjon": { name: "Frug Sauvignon" },
  "Frug Širaz": { name: "Frug Shiraz" },
};

// "Ćevapi 300 g" -> base "Ćevapi", size "300 g"; "Pepsi 0,25 l" -> "0.25 l".
const SIZE = /\s(\d[\d,.]*\s?(?:g|kg|l))$/;

export function translateItem(item: MenuItem): {
  name: string;
  description?: string;
  note?: string;
} {
  const m = item.name.match(SIZE);
  const base = m ? item.name.slice(0, m.index) : item.name;
  const size = m ? m[1].replace(",", ".") : "";
  const en = itemEn[base];
  const name = en ? en.name : base;
  return {
    name: size ? `${name}, ${size}` : name,
    description: en?.description ?? (en ? undefined : item.description),
    note: en?.note ?? (en ? undefined : item.note),
  };
}

// Used by a build-time check: Serbian names that have no translation yet.
export function untranslated(names: string[]): string[] {
  return names
    .map((n) => {
      const m = n.match(SIZE);
      return m ? n.slice(0, m.index) : n;
    })
    .filter((b) => !itemEn[b]);
}

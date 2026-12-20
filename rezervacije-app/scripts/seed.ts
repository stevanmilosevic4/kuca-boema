/**
 * Pravi migrations/0000_seed.sql: početni podaci za Kuću Boema.
 * Pokretanje: node scripts/seed.ts
 *
 * Ovo se izvršava jednom, pri postavljanju. Posle toga sve se menja u aplikaciji.
 */
import { writeFileSync } from "node:fs";
import { DEFAULT_SETTINGS } from "../src/shared/settings.ts";

const R = "kb";
const q = (v: unknown) =>
  v === null || v === undefined ? "NULL" : `'${String(v).replaceAll("'", "''")}'`;

const lines: string[] = [];
const insert = (table: string, row: Record<string, unknown>) => {
  const cols = Object.keys(row);
  lines.push(
    `INSERT INTO ${table} (${cols.join(", ")}) VALUES (${cols
      .map((c) => q(row[c]))
      .join(", ")});`,
  );
};

insert("restaurants", {
  id: R,
  name: "Kuća Boema",
  address: "Hasanaginice 8a, Rakovica, Beograd",
  phone: "+381605009551",
  phone2: "+381113592765",
  email: null,
  timezone: "Europe/Belgrade",
  settings: JSON.stringify(DEFAULT_SETTINGS),
});

const FLOOR = "floor-prizemlje";
insert("floors", { id: FLOOR, restaurant_id: R, name: "Prizemlje", cols: 12, rows: 19, sort: 0 });

// Približan raspored sa snimaka stare aplikacije (brief 3.1). Zoran ga ispravlja u editoru.
// [naziv, kolona, red, širina, visina] — kolona i red počinju od 0.
const layout: [string, number, number, number, number][] = [
  ["1", 1, 1, 1, 1],
  ["2", 4, 1, 1, 1],
  ["3", 7, 1, 1, 1],
  ["4", 10, 3, 1, 1],
  ["5", 1, 5, 1, 2],
  ["6", 4, 5, 1, 2],
  ["7", 7, 5, 1, 2],
  ["18", 10, 5, 1, 2],
  ["17", 1, 8, 2, 1],
  ["8", 1, 10, 2, 1],
  ["9", 4, 10, 1, 1],
  ["10", 1, 12, 1, 2],
  ["15", 5, 12, 1, 1],
  ["14", 9, 12, 1, 1],
  ["16", 10, 14, 1, 1],
  ["11", 1, 16, 1, 2],
  ["12", 5, 16, 1, 2],
  ["13", 7, 16, 1, 2],
];
for (const [name, x, y, w, h] of layout) {
  insert("tables", {
    id: `sto-${name}`,
    restaurant_id: R,
    floor_id: FLOOR,
    name,
    seats: null, // broj mesta nije poznat — upisuje ga Zoran
    x,
    y,
    w,
    h,
    active: 1,
    kind: "table",
    sort: Number(name),
  });
}

// Dva početna naloga, oba Menadžer (brief 5). Lozinku postavljaju preko magic linka.
insert("users", {
  id: "user-nikola",
  restaurant_id: R,
  name: "Nikola Milošević",
  email: "nm@agendum.net",
  role: "manager",
  status: "active",
  push_events: JSON.stringify(["new_request", "waiting"]),
});
insert("users", {
  id: "user-zoran",
  restaurant_id: R,
  name: "Zoran Micević",
  email: "zoki.fifa@gmail.com",
  role: "manager",
  status: "active",
  push_events: JSON.stringify(["new_request", "access_request", "waiting"]),
});

writeFileSync(
  new URL("../migrations/0000_seed.sql", import.meta.url),
  `-- Početni podaci. Generisano iz scripts/seed.ts — ne menjati ručno.\n${lines.join("\n")}\n`,
);
console.log(`migrations/0000_seed.sql: ${lines.length} redova`);

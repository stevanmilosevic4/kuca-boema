# Kuća Boema – rezervacije

Aplikacija za rezervacije restorana Kuća Boema. Jedna PWA, dva dela:

- **Forma za goste** – `/rezervacije/`. Gost šalje zahtev. Ništa se ne potvrđuje automatski.
- **Aplikacija za osoblje** – `/`. Zahtevi, Dan, Gosti, Više.

Plan i odluke: [docs/PLAN.md](docs/PLAN.md).

## Tehnologije

| Deo | Izbor |
|---|---|
| Server | Cloudflare Worker + Hono |
| Baza | Cloudflare D1 (SQLite), šema u `src/worker/db/schema.ts` (Drizzle) |
| Uživo | Durable Object `LiveHub` (WebSocket) |
| Osoblje | React + Vite + Tailwind, PWA |
| Forma za goste | Bez Reacta, mala i brza |
| Deploy | GitHub Actions → Cloudflare, sa grane `main` |
| Rezervna kopija | Svake noći, GitHub Actions (`.github/workflows/backup.yml`) |

## Pokretanje lokalno

```bash
npm install
npm run db:migrate:local
npm run dev
```

- Osoblje: http://localhost:5173/
- Forma: http://localhost:5173/rezervacije/
- Provera: http://localhost:5173/api/health

## Baza

- Promena šeme: izmeni `src/worker/db/schema.ts`, pa `npm run db:generate`.
- Početni podaci (sto, radno vreme, tekstovi, dva menadžera): `scripts/seed.ts` → `migrations/0000_seed.sql`.
- Sva podešavanja su u bazi (`restaurants.settings`), ne u kodu. Menjaju se u aplikaciji.

## Deploy

Deploy radi Cloudflare sam (Workers Builds), na svaki push na `main`.
Token se ne čuva u GitHub-u ni u kodu.

Podešavanje u Cloudflare-u (Workers & Pages → projekat → Settings → Build):

| Polje | Vrednost |
|---|---|
| Build command | (prazno) |
| Deploy command | `npm run deploy` |
| Root directory | `/` |

`npm run deploy` (`scripts/deploy.ts`) nađe ili napravi D1 bazu (EU), uradi build,
primeni migracije baze i postavi novu verziju.

GitHub Actions (`ci.yml`) samo proverava testove i build.

## Struktura

```
src/
  worker/      server: API, LiveHub, baza
  staff/       aplikacija za osoblje (React)
  guest/       forma za goste
  shared/      zajedničko: brend, vreme, podešavanja
rezervacije/   HTML forme za goste
public/        manifest, service worker, ikone
migrations/    SQL migracije baze
```

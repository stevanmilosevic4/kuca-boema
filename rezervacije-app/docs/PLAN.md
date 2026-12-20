# Kuća Boema rezervacije – Korak 1: Plan

Verzija: 20.12.2026. Bez koda. Čeka odobrenje.

---

## 1. Šta sam našao u repou sajta

- Sajt je Next.js statički export. Hostuje se na **GitHub Pages**, ne na Cloudflare Pages.
- Cloudflare se trenutno koristi samo za Web Analytics. Da li je DNS zona kucaboema.rs na Cloudflare-u, iz koda se ne vidi.
- Brend: krem `#f6efe2`, papir `#fbf7ee`, vino `#5a1a22` / `#3d1016`, zlatna `#c69749` / `#e0c486`, mastilo `#211b17`. Fontovi: Playfair Display (naslovi), Inter (tekst). Logo: `public/logo/kucica.png`.
- Putanja `/rezervacije` već postoji na sajtu. To je SEO stranica sa telefonima i radnim vremenom. Nova forma je zamenjuje.
- Dugmad "Rezervišite sto" sada vode na `#kontakt` ili na telefon.

---

## 2. Hosting i tehnologije

**Predlog: Cloudflare Workers + D1 + Durable Objects + R2.**
Sve je na besplatnom planu Cloudflare-a, isti nalog gde je DNS, pa je trošak 0 €. Ako promet ikad pređe besplatne limite, Workers Paid je 5 $ mesečno.

| Deo | Izbor | Zašto |
|---|---|---|
| Server i API | Cloudflare Worker, Hono, TypeScript | Mali, brz, besplatan |
| Baza | D1 (SQLite), lokacija EU | Besplatno do 5 GB. Podaci ostaju u EU |
| Uživo osvežavanje | Durable Object sa WebSocket-om | Jedan "kanal" po restoranu. Takođe drži ko trenutno obrađuje zahtev |
| Rezervna kopija | Cron svake noći, izvoz baze u R2 | Čuva se 30 dana |
| Podsetnici | Cron na svaki minut | Zahtev dugo čeka, rezervacija kasni |
| Push | Web Push (VAPID), potpisivanje u Workeru | Bez spoljnog servisa |
| Email (magic link, rezerva za push) | Resend, besplatno 3.000/mesec | Treba SPF i DKIM zapis u DNS-u |
| Zaštita od botova | Cloudflare Turnstile | Besplatno, bez slagalica |
| Forma za goste | Server-rendered HTML + mali JS (cilj < 40 KB) | Radi i na slabom internetu |
| Aplikacija za osoblje | React + Vite, PWA, Tailwind | Brend boje iz sajta |
| Baza – migracije | Drizzle ORM | Šema u kodu, migracije u repou |
| Deploy | GitHub Actions → `wrangler deploy` sa `main` | Probni link na `*.workers.dev` |

Napomena: sajt koristi Next.js 16. Aplikaciju ne pravim u Next.js-u. Na Workerima je teži i sporiji za ovu namenu.

### 2.1 Adrese i usmeravanje

- **osoblje.kucaboema.rs** → Worker preko "Custom Domain". `noindex` i `robots.txt` zabrana.
- **kucaboema.rs/rezervacije\*** → Worker preko "Route" na istom Workeru. Ostatak sajta i dalje ide na GitHub Pages.
- Uslov: DNS zona je na Cloudflare-u i zapis za `kucaboema.rs` je "Proxied" (narandžasti oblak). Proveravam u koraku 2.
- Ako Worker padne, pada samo `/rezervacije`. Sajt radi dalje. Ako sajt padne, aplikacija radi dalje.
- Na sajtu menjam dve stvari: dugme "Rezerviši" vodi na `/rezervacije`, a stara statička stranica `/rezervacije` se uklanja iz builda (Worker je ionako zaklanja). SEO tekst sa nje prenosim ispod forme.
- **Rezerva** ako DNS nije na Cloudflare-u: prebacujemo nameservere na Cloudflare (besplatno, 15 min, sajt ostaje na GitHub Pages).

---

## 3. Struktura baze

Sve tabele imaju `restaurant_id`. Model dozvoljava više lokala, interfejs ne.
Datum i vreme rezervacije čuvaju se kao lokalno vreme Beograda (`2026-12-24`, `19:30`). Vremenske oznake (kreirano, potvrđeno) u UTC, prikaz uvek u Europe/Belgrade.

| Tabela | Glavna polja |
|---|---|
| `restaurants` | naziv, adresa, telefoni, vremenska zona, `settings` (JSON: radno vreme, termini, pravila forme, bajadere odnos, trajanje, PIN odjava, podsetnici, tekstovi SR/EN, šabloni poruka) |
| `closed_dates` | datum, napomena |
| `floors` | naziv, kolone, redovi, redosled |
| `tables` | sala, naziv, broj mesta (može prazno), x, y, širina, visina, aktivan, `valid_date` (prazno = trajni sto), `parent_ids` (od kojih je nastao) |
| `elements` | sala, vrsta (vrata, šank, kuhinja, ostalo), natpis, x, y, širina, visina |
| `users` | ime, email (može prazno), heš lozinke, uloga (menadžer, šef sale, konobar), status (aktivan, ukinut), heš PIN-a, push događaji, tema |
| `devices` | korisnik, heš tokena uređaja, naziv, poslednja aktivnost, "uređaj u lokalu" da/ne |
| `sessions` | korisnik, uređaj, ističe, poslednja aktivnost |
| `magic_links` | heš tokena, korisnik, ističe, iskorišćen |
| `access_requests` | ime, uređaj, heš IP adrese, status, ko je odlučio, kada |
| `guests` | telefon (E.164, jedinstven), ime, email, kako su čuli, beleška, kreiran |
| `reservations` | gost, datum, vreme, trajanje (min), broj gostiju, bajadere (način, grami gosta, brzi izbor, tekst, tačni grami osoblja), napomena, status, izvor (online, ručno, uvoz), jezik, kreirano, potvrdio/kada, razlog odbijanja ili otkazivanja, obavešten (kanal, ko, kada), došli u, oslobođeno u, `external_ref` (za eBar kasnije) |
| `reservation_tables` | rezervacija, sto |
| `leads` | telefon, ime, email, uneti podaci, prvi i poslednji put, status (otvoren, pozvan, pretvoren u rezervaciju), rezervacija |
| `push_subscriptions` | korisnik, uređaj, endpoint, ključevi, poslednji uspeh, broj grešaka |
| `audit_log` | ko, radnja, entitet, id, pre (JSON), posle (JSON), kada |
| `rate_limits` | ključ (telefon, IP, uređaj), prozor, broj |
| `problem_reports` | korisnik, tekst, ekran, kada |

Razlike u odnosu na predlog iz briefa:

- `staff_pins` je spojen sa `users`. Jedna osoba, jedna tabela, PIN je samo način prijave.
- `table_changes` je zamenjen poljem `valid_date` na stolu. Spajanje ili deljenje za jedan dan pravi privremene stolove za taj datum (npr. "8a", "8b" ili "5+6"). "Vrati" ih briše. Rezervacija se uvek vezuje za pravi red u `tables`, pa Osa, Sala i statistike rade bez posebnih slučajeva. Promene se beleže u `audit_log`.
- Broj dolazaka i nedolazaka gosta se računa iz rezervacija, ne čuva se ručno. Ne može da se raskorači.
- Dodato: `devices`, `sessions`, `magic_links`, `closed_dates`, `problem_reports`.

---

## 4. Lista ekrana

### Gost (kucaboema.rs/rezervacije)

1. Forma, jedna stranica, polja redom iz 4.1. Telefon restorana uvek vidljiv. Prekidač SR/EN u uglu.
2. Stanje "Pozovite nas" – preko 15 gostiju, ili rođendan i proslava.
3. Stanje "Još nije poslato, pokušavamo ponovo".
4. Ekran posle slanja.
5. Politika privatnosti, SR i EN (`/rezervacije/privatnost`).

### Osoblje (osoblje.kucaboema.rs)

**Ulaz**
1. Prijava: email + lozinka, ili magic link
2. Zatraži pristup (ime)
3. Čeka se odobrenje
4. PIN ekran
5. Uputstvo za iPhone (dodaj na početni ekran, u slikama) / ponuda instalacije za Android
6. Dozvola za notifikacije (dugme + objašnjenje)

**Zahtevi**
7. Lista zahteva na čekanju, sa brojačem
8. Zahtev – detalj (Potvrdi, Odbij, Izmeni, Pozovi gosta)
9. Potvrda – izbor stola na planu sale
10. Poruka gostu – izbor kanala (SMS, Viber, WhatsApp, email)
11. Odbijanje – gotovi razlozi
12. Izmena rezervacije (sva polja)

**Dan**
13. Dan – Lista
14. Dan – Osa
15. Dan – Sala
16. Mesečni kalendar sa brojem rezervacija
17. Radnje na rezervaciji (donji panel)
18. Meni stola ⋮ (Spoji sa…, Podeli sto, Vrati)
19. Nova rezervacija (ručni unos)

**Gosti**
20. Lista gostiju, pretraga
21. Gost – detalj i njegove rezervacije
22. Nezavršeni zahtevi

**Više**
23. Statistike + izvoz CSV
24. Podešavanja – meni
25. Editor sale
26. Korisnici i uloge + zahtevi za pristup (odobri, uloga, PIN prikazan jednom, novi PIN, ukini)
27. Ko prima push
28. Radno vreme, zatvoreni datumi, termini
29. Pravila forme, bajadere, trajanje, PIN odjava, podsetnici
30. Šabloni poruka i tekstovi forme (SR/EN)
31. Uvoz rezervacija iz CSV
32. Dnevnik izmena
33. Pomoć
34. Prijavi problem
35. Profil (lozinka, notifikacije, test notifikacije, tema, odjava)

---

## 5. Predlozi za nejasna mesta u briefu

1. **Rođendani i proslave.** Forma nema polje za povod. Predlog: dugme "Rođendan ili proslava?" iznad forme. Dodir prikazuje poruku i dugme "Pozovi". Bez automatskog prepoznavanja iz napomene.
2. **Šef sale i način prijave.** Brief kaže email + lozinka, a pristup na zahtev daje PIN. Predlog: svako ko dobije pristup preko zahteva ulazi PIN-om na svom telefonu. Menadžer može nekome dodati i email + lozinku, za rad sa drugog uređaja.
3. **"Uređaj u lokalu"** za podsetnik da rezervacija kasni. Predlog: u podešavanjima se uređaj označi kao "u lokalu". Ako nijedan nije označen, podsetnik ide šefu sale i menadžerima.
4. **Provera "poznat gost".** Odgovor da/ne otkriva da li je neko bio gost. Zato: samo uz Turnstile, najviše nekoliko upita po IP adresi na sat, i bez razlike u brzini odgovora.
5. **Podaci van Srbije.** D1 je u EU (Cloudflare). U politiku privatnosti ide rečenica o tome, a "hosting provajder" je Cloudflare, Inc.
6. **Email kao rezerva za push i magic link.** Traži nalog na Resend-u (besplatno) i dva DNS zapisa. Šalje sa `rezervacije@kucaboema.rs`.

---

## 6. Šta mi treba pre koraka 2

| # | Šta | Ko |
|---|---|---|
| 1 | Odobrenje hostinga (tačka 2) | Stevan |
| 2 | Novi GitHub repo za aplikaciju (predlog imena: `kuca-boema-rezervacije`) | Stevan klikne "Create" na kartici koju ponudim |
| 3 | Pristup Cloudflare-u: API token za zonu kucaboema.rs (Workers, D1, R2, DNS) i Account ID | Stevan, preko sigurne forme. Token se ne lepi u chat |
| 4 | Potvrda da je DNS kucaboema.rs na Cloudflare-u | Stevan |
| 5 | Resend nalog (ili odluka da email rezerva čeka) | Stevan |
| 6 | Odluke iz tačke 5 (1–3) | Stevan |
| 7 | Podaci firme za politiku privatnosti: pun naziv, sedište, PIB, kontakt email | Može kasnije, pre koraka 13 |

# Kuća Boema 🍷

Web-sajt za tradicionalnu beogradsku kafanu **Kuća Boema**. Statički sajt
(Next.js + Tailwind), hostovan besplatno na **GitHub Pages**.

## Pokretanje lokalno

```bash
npm install
npm run dev
```

Otvorite http://localhost:3000.

## Build (statički export)

```bash
npm run build
```

Generiše `out/` folder sa gotovim HTML/CSS/JS fajlovima.

## Struktura

```
src/
  app/
    layout.tsx     # fontovi, <html lang="sr">, meta podaci (SEO)
    page.tsx       # spaja sve sekcije
    globals.css    # boje (paleta) i osnovni stilovi
  components/
    Navbar.tsx     # navigacija + meni za mobilni
    Hero.tsx       # naslovna sekcija
    About.tsx      # "O nama"
    Menu.tsx       # jelovnik (čita iz src/data/menu.ts)
    Gallery.tsx    # galerija
    Visit.tsx      # radno vreme + mapa
    Contact.tsx    # online rezervacija, telefon, email
    Footer.tsx
  data/
    menu.ts        # <- OVDE menjate jela i cene
```

## Podaci o kafani

- **Adresa:** Hasanaginice 8a, Rakovica, 11090 Beograd
- **Telefon:** +381 60 500 9551, fiksni +381 11 359 2765
- **Email:** office@kucaboema.rs
- **Radno vreme:** utorak–subota 09–23h, nedelja 10–20h, ponedeljak neradan
- **Sajt:** https://kucaboema.rs
- **Rezervacije:** https://kucaboema.rs/rezervacije/ (online forma)
- **Instagram:** @kucaboema

Jela i cene se menjaju u `src/data/menu.ts`.

## Objavljivanje

Svaki `git push` na granu `main` automatski build-uje i objavljuje sajt na
https://kucaboema.rs (vidi `.github/workflows/deploy.yml`).

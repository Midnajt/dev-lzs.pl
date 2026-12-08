<p align="center">
  <img src="logos/logo-lzs.png" alt="Znak Krajowego Zrzeszenia LZS" width="128" />
</p>

# lzs.pl

Odświeżona strona [Krajowego Zrzeszenia LZS](https://lzs.pl) przygotowana przez [AddPattern](https://addpattern.pl) (Marcin Krzysztoszek).

Zastępuje dotychczasowy WordPress. Jedno miejsce na aktualności, komunikaty, regulaminy, kalendarz zawodów i kontakt — bez zbędnych warstw, z czytelną hierarchią i szybszym dostępem do tego, czego szukają kluby i zawodnicy.

**Produkcja:** [lzs.pl](https://lzs.pl)  
**Podgląd deweloperski:** [GitHub Pages](https://midnajt.github.io/dev-lzs.pl/)

## Cel strony

Krajowe Zrzeszenie LZS skupia sport na wsi: kluby, zawody i szesnaście wojewódzkich zrzeszeń. Strona ma to pokazywać wprost — co się dzieje, gdzie zadzwonić, które dokumenty obowiązują.

- **Przejrzystość** — aktualności, komunikaty i regulaminy jako osobne wejścia w menu, bez zlepiania ich w jeden worek. Kalendarz, galerie i kontakt są obok, nie schowane w stopce.
- **Nowoczesny UX** — stały nagłówek, czytelne stany po przewinięciu i na telefonie. Ścieżka jest krótka: Start, Aktualności, Komunikaty, Regulaminy, Kalendarz, Galerie, Kontakt.
- **Nowoczesny UI** — paleta z żywej lzs.pl (zieleń `#417212`, biel, czarna stopka), znak LZS zamiast ozdobnych grafik, typografia i odstępy dobrane pod skanowanie wzrokiem, nie pod długie bloki WordPressa.
- **Lekki front** — statyczna aplikacja SPA, bez backendu i bez bazy. Mniej powierzchni do awarii, prostszy hosting, szybsze wczytywanie.

## Tech stack

| Warstwa | Technologia |
| --- | --- |
| Runtime UI | React 19, TypeScript (strict, `tsc -b` przed bundlem) |
| Bundler | Vite 8 (`root` = `client/`, `outDir` = `dist/` w korzeniu) |
| Style | Tailwind CSS v4, tokeny w `index.css` `:root` + lustro `theme.ts` |
| UI kit | shadcn/ui (New York), Radix Slot, Lucide |
| i18n | i18next / react-i18next — tylko PL |
| Nawigacja | hash (`#/aktualnosci`, `#/komunikaty`, `#/regulaminy`, `#/kalendarz`, `#/galerie`, `#/kontakt`) — bez React Router |
| Hosting | pliki statyczne na FTP (Apache, `public_html`); podgląd na GitHub Pages |
| Narzędzia | npm + `package-lock.json`, ESLint, vite-imagetools |
| Env | wyłącznie `import.meta.env.VITE_*` (patrz `.env.example`) |

## Komendy

Z korzenia repo (Node 22):

```bash
npm ci
npm run dev
npm run build
npm run preview
npm run lint
```

`npm run dev` otwiera Vite z katalogiem głównym `client/`. `npm run build` = `tsc -b && vite build`. Wynik ląduje w `dist/` razem z `.htaccess`, `sitemap.xml` i `robots.txt`.

Zmienne są w [`.env.example`](.env.example): `VITE_BASE=/` i `VITE_SITE_URL=https://lzs.pl`. Skopiuj do `.env` tylko wtedy, gdy zmieniasz bazę albo domenę. Na GitHub Pages workflow ustawia `VITE_BASE=/dev-lzs.pl/` i `VITE_SITE_URL=https://midnajt.github.io/dev-lzs.pl`.

## Publikacja

Wgraj **zawartość** `dist/` (w tym `.htaccess`) do `public_html`. Nie wrzucaj `node_modules/`, `client/`, `.cursor/` ani `.env`.

Podgląd na GitHub Pages buduje się z `main` przez [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).

## W repozytorium

| Ścieżka | Po co |
| --- | --- |
| [DOCS/kolory.md](DOCS/kolory.md) | Paleta zmierzona na żywej lzs.pl |
| [DOCS/strony.md](DOCS/strony.md) | Mapa menu i bloków **nowej** strony |
| [DOCS/current-map-site/00-decyzje.md](DOCS/current-map-site/00-decyzje.md) | Mapa treści **obecnej** lzs.pl (WordPress) — co przenieść, co zostawić |
| [DOCS/pasek-dostepnosci.md](DOCS/pasek-dostepnosci.md) | Pływający pasek dostępności i Facebook |
| [logos/](logos/) | Znak LZS i favicony |
| [podglad-kolorow.html](podglad-kolorow.html) | Statyczne próbki hex |

Reguły przy pracy w Cursorze są w `.cursor/rules/`.

# Wdrożenie lzs.pl na FTP

Instrukcja dla produkcji (`public_html` na hostingu lzs.pl). **Nie wdrażaj bez osobnej zgody.** Podgląd deweloperski to GitHub Pages: https://midnajt.github.io/dev-lzs.pl/

## Ryzyko krytyczne

Linki do PDF-ów, zdjęć galerii i obrazków wpisów wskazują na `https://lzs.pl/wp-content/uploads/…`.

Przy wrzucaniu builda **nie wolno usuwać** katalogu `wp-content/` (zwłaszcza `wp-content/uploads/`). Bez niego komunikaty, regulaminy, galerie i miniatury aktualności przestają działać.

## Przed wrzutem

1. Zrób pełną kopię WordPressa (pliki + baza) albo przynajmniej całego `public_html`.
2. Lokalnie: `npm ci` i `npm run build` z produkcyjnymi zmiennymi:
   - `VITE_BASE=/`
   - `VITE_SITE_URL=https://lzs.pl`
3. Sprawdź, że w `dist/` są: `index.html`, `.htaccess`, `sitemap.xml`, `robots.txt`, `assets/`, `content/`, `assets/images/og-image.jpg`.

## Wrzut na FTP

1. Wgraj **zawartość** `dist/` do `public_html` (nadpisz `index.html`, assety SPA, `.htaccess`, `content/`).
2. Zostaw nietknięte:
   - `wp-content/uploads/`
   - ewentualne pliki weryfikacyjne (SSL, Search Console) poza `dist/`
3. Nie kasuj całego `public_html` „w czystość” — tylko podmień pliki SPA.
4. Po wrzucie otwórz:
   - `https://lzs.pl/`
   - stary adres WP (np. `/statut/`) — powinien 301 → `/#/o-nas/statut`
   - `#/komunikaty`, `#/galerie/2026`, jeden PDF z komunikatów

## Po wdrożeniu (bez rebuildu)

Treść w `public/content/` da się wymienić na FTP (kalendarz, JSON stron, komunikaty). Po podmianie prawdziwego `kalendarz.json` usuń flagę `demo`.

## Czego nie robić

- Nie dodawać skryptu automatycznego FTP bez prośby.
- Nie stawiać Expressa / MySQL „na zapas”.
- Nie usuwać `wp-content/uploads` przy sprzątaniu WordPressa.

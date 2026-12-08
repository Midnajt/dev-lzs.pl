---
name: Odświeżenie lzs.pl
overview: Etapowy plan przebudowy SPA lzs.pl według LZS_DESIGN_SYSTEM.md (nowa paleta, Bento Grid z animacją motion) z przeniesieniem wszystkich 80 stron WordPress, wyszukiwarką komunikatów, interaktywnym kalendarzem z JSON, panelem dostępności z pionowym paskiem social po prawej i notatkami klienta.
todos:
  - id: e1-tokens
    content: "Etap 1: tokeny i fonty z design systemu (index.css i theme.ts), aktualizacja reguł i dokumentów kolorów, logo-lzs.png w nagłówku, fakty w site.ts"
    status: completed
  - id: e2-routing
    content: "Etap 2: zagnieżdżone hashe, manifest stron, lib/content.ts z typami, przekierowania 301 w .htaccess dla 80 slugów i wpisów, sitemap z manifestu"
    status: completed
  - id: e3-layout
    content: "Etap 3: nagłówek z mega-menu, menu mobilne, stopka z trzema przyciskami i paskiem partnerów (legacy i Program KLUB)"
    status: completed
  - id: e4-a11y
    content: "Etap 4: panel dostępności (subagent a11y-toolbar) z pionowym stosem social FB, X, IG, TikTok po prawej"
    status: completed
  - id: e5-bento
    content: "Etap 5: motion, MotionGrid i BentoTile, strona główna z kaflami A–G, pas O nas, szybkie linki (Ubezpieczenie, Druki, PNWM), przejścia między sekcjami"
    status: completed
  - id: e6-documents
    content: "Etap 6: import TablePress do JSON, DocumentCenter z wyszukiwarką i filtrami dla Komunikatów i Regulaminów"
    status: completed
  - id: e7-calendar
    content: "Etap 7: format kalendarz.json, widok miesiąca i lista, filtry, eksport .ics, dane demo oznaczone flagą"
    status: completed
  - id: e8-news
    content: "Etap 8: import wpisów 2025–2026 przez WP REST, lista aktualności i widok artykułu z DOMPurify"
    status: completed
  - id: e9-galleries
    content: "Etap 9: albumy 2016–2026 w JSON, dostępny lightbox"
    status: completed
  - id: e10-pages
    content: "Etap 10: import stron WP, szablon ContentPage, O nas, Wojewódzkie Zrzeszenia, Sport, Do pobrania, Polityka prywatności, Archiwum"
    status: completed
  - id: e11-qa
    content: "Etap 11: SEO dla każdej podstrony, brand-guard, motion-reviewer, testy szerokości, klawiatury i kontrastu, raport"
    status: completed
  - id: e12-publish
    content: "Etap 12: pull request z cursor-agent do main, podgląd na GitHub Pages, instrukcja FTP (zostawić wp-content/uploads), wdrożenie tylko za zgodą"
    status: completed
isProject: false
---

# Odświeżenie lzs.pl — plan pracy

Plan do realizacji etapami w kolejnych sesjach. Źródło: notatki klienta z 8.12.2026, [DOCS/LZS_DESIGN_SYSTEM.md](../../DOCS/LZS_DESIGN_SYSTEM.md) i mapa obecnej strony w [DOCS/current-map-site/](../../DOCS/current-map-site/00-decyzje.md).

## Notatki klienta (oryginał)

- Komunikaty — tam są umieszczane regulaminy — dodać wyszukiwarkę.
- Jak ktoś wchodzi na naszą stronę (notatka urwana; rozumiana jako pierwszy ekran).
- Dodaj nowoczesny kalendarz, to nie może być PDF.
- Ubezpieczenie członków zostaw i logotypy zostaw na stronie Druki i logotypy.
- Podstawowe informacje dla wnioskodawcy PNWM do zostawienia.
- Logo Rządowego Programu „Klub” zostawić.
- Przenieś linki (social media) do bocznej nawigacji.
- Koniecznie usuń logo 80-lecia i wstaw logo LZS (kółeczko).
- O nas — dodaj: zrzeszamy 6 tys. klubów, istniejemy 80 lat, nasi zawodnicy zdobyli… (liczba do uzupełnienia).
- Dodaj panel dostępności cyfrowej jak na rzadowyprogramklub.pl.

## Ustalenia (z pytań)

- **Wygląd:** paleta i typografia z [DOCS/LZS_DESIGN_SYSTEM.md](../../DOCS/LZS_DESIGN_SYSTEM.md): forest, green, lime, Manrope i Inter. Pasek dostępności też przechodzi na nowe tokeny. Trzeba przy tym zaktualizować reguły, które dziś wymagają `#417212`: [.cursor/rules/theme.mdc](../rules/theme.mdc), [.cursor/rules/frontend.mdc](../rules/frontend.mdc), [DOCS/kolory.md](../../DOCS/kolory.md) i [DOCS/pasek-dostepnosci.md](../../DOCS/pasek-dostepnosci.md).
- **Animacje:** biblioteka `motion` (`motion/react`), wariant z sekcji 5.4 design systemu.
- **Social:** po prawej stronie pionowy stos kafelków Facebook, X, Instagram i TikTok, a pod nim przycisk dostępności. To rozszerza obecny wzór, w którym jest tylko Facebook.
- **Logo:** w nagłówku [logos/logo-lzs.png](../../logos/logo-lzs.png). Baner 80-lecia (`legacy/banners/lzs-organizator-msit-80.svg`) nie pojawia się nigdzie na stronie.
- **Program KLUB:** pobieram znak Programu i stawiam go jako kafel z linkiem do rzadowyprogramklub.pl, na stronie głównej i w pasku partnerów.
- **Komunikaty i regulaminy:** pełne archiwum 2013–2026 w JSON. PDF-y zostają linkami do `lzs.pl/wp-content/uploads/...`.
- **Kalendarz:** komponent i format JSON z danymi przykładowymi. Prawdziwe dane dostarczy klient.
- **O nas:** 6 tys. klubów, 80 lat, 350+ olimpijczyków. Miejsce na liczbę medali zostaje do uzupełnienia. Notatkę klienta „Jak ktoś wchodzi na naszą stronę” rozumiem jako pierwszy ekran z siatką Bento.
- **Zakres:** wszystkie 80 stron WordPress, według mapy w [DOCS/current-map-site/15-mapa-url.md](../../DOCS/current-map-site/15-mapa-url.md).

## Ryzyko krytyczne przed wdrożeniem na FTP

Linki do PDF-ów, zdjęć galerii i obrazków wpisów wskazują na `lzs.pl/wp-content/uploads/`. Przy wrzucaniu `dist/` na `public_html` **nie wolno usunąć katalogu `wp-content/uploads`**. Przed wdrożeniem trzeba też zrobić kopię całego WordPressa. Agent przygotuje instrukcję dla FTP. Samo wdrożenie tylko za zgodą użytkownika.

## Architektura treści

Zostaje obecny stos: Vite, React 19, nawigacja po hashach, bez backendu. Treść leży w JSON w `client/public/content/`, więc można ją podmienić na FTP bez nowego builda. Jednorazowe skrypty importu w `scripts/import/` pobierają dane z REST API WordPressa i tabel TablePress. Uruchamia się je lokalnie i nie są częścią builda.

```mermaid
flowchart LR
  wpRest["WP REST i HTML lzs.pl"] --> importScripts["scripts/import/*.mjs"]
  importScripts --> contentJson["client/public/content/*.json"]
  clientData["Dane od klienta: kalendarz, medale"] --> contentJson
  contentJson --> contentLoader["lib/content.ts fetch, abort, błędy"]
  contentLoader --> views["Widoki: Bento, listy, ContentPage"]
  views --> motionGrid["MotionGrid motion/react"]
```

Routing do rozszerzenia w [client/src/lib/hash-view.tsx](../../client/src/lib/hash-view.tsx). Obecny `parseHash` odrzuca adresy z więcej niż jednym segmentem. Po zmianie obsłuży adresy typu `#/sekcja/podstrona`, na przykład `#/o-nas/statut`, `#/zrzeszenia/mazowieckie` i `#/aktualnosci/<slug>`. Podstrony z treścią redakcyjną nie dostają osobnych komponentów. Obsłuży je jeden szablon `ContentPage`, który składa stronę z bloków JSON: tekst, lista dokumentów, kontakty, statystyki i galeria. Mapę adresów (manifest) wykorzystają menu, `HASH_PAGES` (sitemap) w [vite.config.ts](../../vite.config.ts) i reguły w `.htaccess`.

## Etapy

### Etap 1. Fundament wizualny

- Tokeny design systemu w `:root` w [client/src/index.css](../../client/src/index.css) i lustrze [client/src/config/theme.ts](../../client/src/config/theme.ts). Fonty Manrope i Inter hostowane lokalnie (`@fontsource-variable/*`). Ciemniejsza zieleń `#006D36` tam, gdzie na zieleni stoi mały biały tekst.
- Aktualizacja reguł i dokumentów, które opisują starą paletę.
- Logo `logo-lzs.png` w nagłówku. Fakty w [client/src/config/site.ts](../../client/src/config/site.ts): adres, social, `clubsApproxThousands: 6`, lata istnienia liczone z `foundedYear`.

### Etap 2. Routing i warstwa danych

- Zagnieżdżone hashe, manifest stron, `lib/content.ts` z typami Article, Event, Document, Page, Region i Album.
- `.htaccess`: przekierowania 301 dla wszystkich 80 slugów, aliasów `index.php/…`, `komunikaty-i-wyniki`, `regulamin-imprez`, `galerie-20xx` oraz adresów wpisów `/YYYY/MM/DD/slug/`.
- Sitemap generowana z manifestu.

### Etap 3. Layout

- Nagłówek z mega-menu. Siedem pozycji głównych plus grupy O nas, Sport i programy, Zrzeszenia i Do pobrania. Do tego menu mobilne.
- Stopka z trzema przyciskami: Imprezy centralne, Wojewódzkie Zrzeszenia i Do pobrania. W stopce też pasek partnerów z 18 logotypami z `client/assets/legacy/partners/` oraz znakiem Programu KLUB, opisanymi w [client/assets/ASSETS.md](../../client/assets/ASSETS.md).

### Etap 4. Panel dostępności i social

- Panel zrobi subagent `a11y-toolbar` według [DOCS/pasek-dostepnosci.md](../../DOCS/pasek-dostepnosci.md): osiem narzędzi, klucz `a11y-tools` w localStorage i skrypt w `index.html`, który nakłada ustawienia przed startem Reacta.
- Zmiana względem wzoru: zamiast samego Facebooka po prawej stoi pionowy stos kafelków FB, X, IG i TikTok, a pod nim przycisk dostępności. Pozycje `top` kafelków są liczone od góry. Na telefonie stos się zwija, żeby nie zasłaniał treści, a przy otwartym menu mobilnym się chowa.

### Etap 5. Strona główna z animowanym Bento Grid

- Instalacja `motion` oraz komponenty `MotionGrid` i `BentoTile`. Parametry animacji z sekcji 5.2 design systemu. Obsługa `prefers-reduced-motion`. Animacja przejścia jest w stałym layoucie w [client/src/App.tsx](../../client/src/App.tsx), a jej kluczem jest główna sekcja.
- Kafle A–G:
  - A: Poznaj LZS, ze zdjęciem ze Spały 2021 z `legacy/slider/`.
  - B: Program KLUB, ze znakiem i linkiem.
  - C: najbliższe imprezy z kalendarza.
  - D: najnowsze komunikaty.
  - E: 16 Wojewódzkich Zrzeszeń.
  - F: wyróżniona aktualność.
  - G: regulaminy i druki.
- Pod siatką:
  - Pas „O nas”: 6 tys. klubów, 80 lat, 200 tys. członków, 350+ olimpijczyków i miejsce na liczbę medali.
  - Najnowsze aktualności.
  - Szybkie linki: Ubezpieczenie członków, Druki i logotypy, Informacje dla wnioskodawcy PNWM, Standardy ochrony dzieci i Organizator.
  - Partnerzy.

### Etap 6. Komunikaty i Regulaminy

- `scripts/import/tablepress.mjs` czyta tabele z `/komunikaty-i-wyniki/` i `/regulamin-imprez/`. Zapisuje do `content/komunikaty.json` i `content/regulaminy.json`: tytuł, rok, datę, typ (wyniki, komunikat końcowy, komunikat organizacyjny), miejsce i adres PDF.
- Wspólny widok listy dokumentów `DocumentCenter`:
  - wyszukiwarka odporna na polskie znaki, z opóźnieniem przy wpisywaniu i frazą zapisaną w hashu, np. `#/komunikaty?q=`;
  - filtry roku i typu, stronicowanie;
  - stany: brak wyników i błąd ładowania.

### Etap 7. Kalendarz

- Format `content/kalendarz.json`: tytuł, data od i do, miejsce, dyscyplina, typ imprezy (mistrzowska, masowa, turystyczna, inna), załączniki.
- `CalendarPage`:
  - widok miesiąca, który da się obsłużyć klawiaturą, oraz lista nadchodzących imprez;
  - filtry dyscypliny i typu;
  - przycisk „Dodaj do kalendarza”, który generuje plik `.ics` po stronie przeglądarki.
- Dane przykładowe mają flagę `demo` i widoczny komunikat na podglądzie. Nie trafią na produkcję.

### Etap 8. Aktualności i artykuł

- Import wpisów przez WP REST do `content/news/<rok>.json`. Treść HTML jest czyszczona biblioteką DOMPurify.
- Lista z kategoriami, wyszukiwaniem i stronicowaniem oraz widok artykułu `#/aktualnosci/<slug>`.
- Domyślnie wpisy z 2025 i 2026. Starsze z 2467 wpisów trafią do archiwum. Do potwierdzenia przed startem etapu.

### Etap 9. Galerie

- Albumy 2016–2026 w `content/galerie.json` ze zdjęciami z `wp-content/uploads`.
- Dostępny lightbox: Esc, strzałki i przywracanie fokusu.

### Etap 10. Pozostałe podstrony (szablon `ContentPage`)

- `scripts/import/pages.mjs` pobiera treść stron z REST i zapisuje ją jako bloki w `content/pages/<slug>.json`. Każdą stronę trzeba przejrzeć ręcznie.
- Grupy według [DOCS/current-map-site/](../../DOCS/current-map-site/00-decyzje.md):
  - O nas (Kim jesteśmy ze statystykami, Statut, Władze, Historia, Dokumentacja, Działalność organów, Umowy, Zakupy);
  - hub i 16 Wojewódzkich Zrzeszeń;
  - Sport i programy (OSSM, WLKS, Igrzyska, PKCzeka, Złota Wieża, Imprezy centralne i inne);
  - Do pobrania (Druki i logotypy, Ubezpieczenia członków z polisami 2026, PNWM, broszury, Wiadomości Sportowe, wydawnictwa);
  - Polityka prywatności;
  - Archiwum (Zielone Bractwo, plansze 70 i 75 lat, plebiscyty, XX Zjazd).
- Strony testowe i puste (`test-glownej`, `strona-w-przygotowaniu`, stub igrzysk 2022) dostają tylko przekierowanie.

### Etap 11. SEO, dostępność, jakość

- `DocumentMeta` dla każdej podstrony i `og-image.jpg`.
- Kontrola przez `brand-guard` i `motion-reviewer`.
- Ręczne testy: szerokości od 320 do 1920 px, klawiatura, powiększenie 200%, kontrast. Do tego Lighthouse.
- Raport w `.cursor/reports/` i wpis w `Ostatnie zadania` w [.cursor/rules/shared.mdc](../rules/shared.mdc).

### Etap 12. Publikacja

- Commity na gałęzi `cursor-agent` i jeden pull request do `main`. Podgląd na GitHub Pages.
- Instrukcja wdrożenia na FTP: kopia WordPressa, zostawienie `wp-content/uploads`, wrzucenie zawartości `dist/`. Tylko za zgodą użytkownika.

## Otwarte punkty, które uzupełni klient

- Liczba medali do zdania „Nasi zawodnicy zdobyli…”.
- Prawdziwe dane kalendarza w formacie JSON z etapu 7.
- Zakres archiwum aktualności (do potwierdzenia przed etapem 8).

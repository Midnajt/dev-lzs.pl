# Pływający pasek: dostępność + stos social

Specyfikacja paska na lzs.pl. Twarde reguły są w `.cursor/rules/frontend.mdc`. Osiem narzędzi wzoruje się na rzadowyprogramklub.pl. Kolory są zielenią LZS i płaskimi barwami marek social.

## Po co

Przy prawej krawędzi okna, pod nagłówkiem, stoi pionowy stos czterech kafelków social, pod nimi kafelek „UI”, a pod nim przycisk dostępności. Social i UI zostają przy krawędzi ekranu. Przycisk dostępności jedzie razem z panelem „Narzędzia dostępności”.

Na telefonie (poniżej 768 px) cztery ikony są zwinięte, żeby nie zasłaniały treści. Zostaje przycisk dostępności, kafelek „rozwiń media” i kafelek „UI”. Gdy otwarta jest szuflada menu, cały stos znika.

## Geometria

Moduł: kafelek **52×52 px**, odstęp **8 px**, start **`top: 140px`**. Krok = 52 + 8 = **60 px**. Pozycje licz od startu, nie jako luźne liczby.

```
start = 140px
step  = 60px
top(n) = start + n * step
```

Desktop (szerokość ≥ 768 px), stos zawsze rozwinięty. Przycisk „rozwiń media” jest ukryty (`display: none`, poza tab order).

```
          prawa krawędź okna
                 |
  n=0  140px  [ Facebook 52×52 ]
  n=1  200px  [ X ]
  n=2  260px  [ Instagram ]
  n=3  320px  [ TikTok ]
  n=4  380px  [ UI ]
  n=5  440px  [ przycisk 52×52 ] [ panel, gdy otwarty ]
                 |
```

440 = 140 + 5 × 60. Panel: `max-height: calc(100svh - (slide-top + 16px))`.

Telefon (`max-width: 767px`), stos zwinięty:

```
  n=0  140px  [ przycisk dostępności ]
  n=1  200px  [ rozwiń media ]
  n=2  260px  [ UI ]
               cztery ikony schowane (nie łapią klików, nie są w tab order)
```

Po rozwinięciu ikony wchodzą **pod** kafelkiem UI, nadal przy prawej krawędzi, od y ≥ 140 (hamburger jest w belce, wyżej):

```
  140px  [ dostępność ]
  200px  [ zwiń media ]
  260px  [ UI ]
  320px  [ Facebook ]   start + 3*step
  380px  [ X ]
  440px  [ Instagram ]
  500px  [ TikTok ]
```

Drugie kliknięcie zwija. Escape: najpierw zamyka panel dostępności (fokus wraca na przycisk dostępności). Gdy panel jest zamknięty, a social rozwinięty — zwija social i wraca fokus na przycisk mediów.

## Układ CSS

- Kotwicznik `nav.a11y-toolbar`: `position: fixed; top: 0; right: 0; z-index: 1102; width: 0; height: 0; overflow: visible; pointer-events: none`. **Bez `transform`** — inaczej `position: fixed` social liczy się względem paska i ikony jadą z panelem.
- Zmienne na kotwiczniku: `--a11y-tile: 52px`, `--a11y-gap: 8px`, `--a11y-start: 140px`, `--a11y-step: calc(52px + 8px)`. Desktop `--a11y-slide-top: calc(start + 5 * step)`. Na telefonie slajd wraca na `--a11y-start`. Kafelek UI (`.a11y-toolbar__ui`) to link na `#/ui`, tło `--color-accent`.
- Każdy kafelek social (`.a11y-toolbar__facebook` / `__x` / `__instagram` / `__tiktok`): `position: fixed; right: 0`. `href` wyłącznie z `site.facebook`, `site.x`, `site.instagram`, `site.tiktok`. `target="_blank"`, `rel="noopener noreferrer"`. Etykiety: `footer.facebookLabel`, `footer.xLabel`, `footer.instagramLabel`, `footer.tiktokLabel`.
- Zaokrąglenie tylko od lewej: `12px 0 0 12px`. Cień `-8px 10px 24px rgba(0, 0, 0, 0.22)`. Biała ikona 30×30.
- Slajd `.a11y-toolbar__slide`: `position: fixed; top: var(--a11y-slide-top); right: 0; width: min(280px, calc(100vw - 68px))`. Zamknięty: `transform: translateX(100%)`. Otwarty (`.a11y-toolbar.is-open`): `translateX(0)`. Czas 0,45 s, krzywa `cubic-bezier(0.22, 1, 0.36, 1)`.
- Przycisk `.a11y-toolbar__toggle`: `position: absolute; top: 0; right: 100%` **w slajdzie**, więc sunie z panelem. Tło `--color-accent` (`#006D36`), kreska u dołu `--color-forest` (`inset 0 -3px 0 #102C23`), hover `--color-forest`. Ikona postaci biała.
- Przycisk mediów `.a11y-toolbar__social-toggle`: na telefonie `position: fixed` jako pierwszy kafelek pod dostępnością. `aria-expanded`, `aria-controls="a11y-social"`. Etykiety `a11y.socialOpen` / `a11y.socialClose`. Tło `--color-forest`, po rozwinięciu `--color-accent`.
- Panel `.a11y-toolbar__panel`: białe tło, `border-radius: 0 0 0 16px`, `max-height: calc(100svh - (var(--a11y-slide-top) + 16px))` (na desktopie 396 px), overflow auto. Tytuł sticky, ten sam pas co przycisk (zieleń `#006D36`, 52 px, kreska `#102C23`, 14 px, waga 700).
- `pointer-events: none` na kotwiczniku, opakowaniu social i zamkniętym slajdzie; `pointer-events: auto` na kafelkach, przyciskach i otwartym panelu.
- Zwinięte social na telefonie: `visibility: hidden; pointer-events: none` oraz `inert` na grupie `#a11y-social`.
- Otwarta szuflada (`.nav.is-open` na `#site-nav`): `#root:has(.nav.is-open)` ukrywa social, przycisk mediów i slajd (`visibility: hidden; pointer-events: none`).

Przy oknie ~390 px otwarty panel ma width `100vw - 68px` i mieści się bez poziomego scrolla. Hamburger jest w belce (y poniżej 76 px). Kafelki startują od 140 px i go nie nachodzą.

## Kolory kafelków

Tokeny w `:root` (`index.css`) i w `theme.ts`. W komponentach nie ma hexów.

| Kafelek | Tło | Hover |
| --- | --- | --- |
| Facebook | `--color-facebook` `#1877F2` | `--color-facebook-dark` `#0D65D9` |
| X | `--color-x` `#000000` | `--color-x-dark` `#171A18` (`--graphite`) |
| Instagram | `--color-instagram` `#C13584` | `--color-instagram-dark` `#A12C6E` |
| TikTok | `--color-tiktok` `#111111` | `--color-tiktok-dark` `#000000` |
| Dostępność, tytuł panelu | `--color-accent` `#006D36` | `--color-forest` `#102C23` |

Instagram jest płaskim fioletem, nie gradientem, żeby biała ikona miała stały kontrast. Granatu `#0f2341` i czerwieni `#c8102e` z wzorca Programu KLUB nie używaj. Nie wstawiaj logo LZS między kafelki.

## Narzędzia w panelu

Trzy grupy + reset. Etykiety z locale, nie z JSX.

### Wielkość tekstu

Regulator: minus | `{{value}}%` | plus. Zakres **100–200%**, krok **10%**. `aria-live="polite"` na skali. Na min/max przycisk ma `aria-disabled`.

Skala idzie na `<html>`: klasa `a11y-scaled` i `--a11y-scale` (1.1 … 2). CSS: `html.a11y-scaled { font-size: calc(100% * var(--a11y-scale, 1)); }`. Przy 100% zdejmij klasę i właściwość.

### Wygląd strony (wzajemnie się wykluczają)

Jedno `schema`: `grayscale` | `contrast` | `light` | `null`. Drugie kliknięcie tej samej pozycji gasi tryb.

- **Odcienie szarości** — `filter: grayscale(1)` na `main`, stopce i panelach menu (`.nav__panel`); w belce na dzieciach `.site-header__bar` poza `#site-nav`, żeby linki menu zostały czytelne. Nie nakładaj na sam pasek.
- **Wysoki kontrast** — tło strony `#000`, tekst `#fff`, linki `#ffff40`. Cienie i text-shadow znikają. Kontrolki i `.btn` mają białą obwódkę. `color-scheme: dark` na `html`.
- **Jasne tło** — tło `#fff`, tekst i linki `#000`, obwódki czarne.

Pasek jest w selektorach `:not(.a11y-toolbar):not(.a11y-toolbar *)`, więc w kontraście zostaje zielony z białą ikoną (da się trafić).

### Czytanie (niezależne od wyglądu)

- **Podkreśl linki** — `html.a11y-underline a:not(.a11y-toolbar a) { text-decoration: underline !important; }`.
- **Czytelna czcionka** — `--font-body` i `--font-display` na Verdana, Arial, Helvetica, sans-serif. Sam pasek zostaje przy Segoe UI 16 px.

### Reset

Przywraca 100%, `schema: null`, wyłącza podkreślenie i Verdana, **usuwa** klucz z `localStorage`. Gdy stan i tak jest początkowy, przycisk `aria-disabled`.

Włączona pozycja (`.is-active`): jasne tło, zielony glif, kreska 3 px z lewej w `#006D36`.

## Stan i start bez mignięcia

Klucz: `a11y-tools`. Kształt:

```json
{ "font": 100, "schema": null, "underline": false, "readable": false }
```

`font` snapuj do wielokrotności 10 i tnij do 100–200. Nieznane `schema` → `null`. Przy stanie początkowym nie trzymaj klucza (kasuj).

W `index.html`, **w `<head>` przed Reactem**, ten sam odczyt: jeśli jest zapis, od razu klasy na `document.documentElement`. Inaczej przy odświeżeniu widać chwilę zwykłej strony, potem kontrast.

Komponent React (`AccessibilityToolbar`) czyta stan przy montażu, nakłada go w `useLayoutEffect`, zapisuje przy każdej zmianie.

## Klawiatura, fokus, mobile

- `aria-expanded` na przycisku dostępności, `aria-controls="a11y-panel"`.
- `aria-expanded` na przycisku mediów, `aria-controls="a11y-social"`. Grupa ma etykietę `a11y.social`.
- Escape: zamknij panel i `focus()` na przycisk dostępności. Gdy panel już zamknięty, a social na telefonie rozwinięty — zwiń i `focus()` na przycisk mediów.
- `pointerdown` poza `nav.a11y-toolbar`: zamknij panel (klik w logo, treść, stopkę). Social tego kliku nie zwija.
- Zamknięty panel: atrybut `inert`. Narzędzia i reset: `tabIndex={open ? 0 : -1}`. Zwinięte social: `inert` na grupie.
- Fokus widoczny: kafelki i przyciski stosu — biały outline w środku; narzędzia — outline w kolorze akcentu.
- `prefers-reduced-motion: reduce`: `transition: none` na slajdzie.

## Kolory i typografia paska

| Element | Wartość |
| --- | --- |
| Przycisk, tytuł panelu | tło `#006D36`, tekst biały, kreska `#102C23` |
| Hover przycisku dostępności | `#102C23` |
| Social | tokeny z tabeli wyżej, ikona biała |
| Etykiety grup | 11 px, uppercase, tracking 0.12 em, kolor akcentu |
| Lista narzędzi | 14 px, waga 600, min-height 40 px |
| Krój paska | Segoe UI 16 px (nie dziedziczy skali strony) |
| Czas slajdu | 0,45 s |

## Klucze i18n (`pl.json`)

Blok `a11y` jak wyżej plus:

```json
{
  "social": "Media społecznościowe",
  "socialOpen": "Rozwiń media społecznościowe",
  "socialClose": "Zwiń media społecznościowe"
}
```

Etykiety kafelków: `footer.facebookLabel`, `footer.xLabel`, `footer.instagramLabel`, `footer.tiktokLabel` (profil Krajowego Zrzeszenia, nie Programu KLUB). URL wyłącznie z `site.ts`. Gdy pole social jest puste, nie wymyślaj adresu.

## Montaż w aplikacji

- Render w `App.tsx` obok nagłówka i stopki (jeden pasek na całą SPA).
- Style: `client/src/styles/a11y.css`, import w `index.css`.
- Tokeny social i akcentu w `:root` **oraz** `theme.ts`.
- Boot-skrypt w `client/index.html` (ten sam klucz `a11y-tools`).
- Ikony: `FacebookIcon`, `XIcon`, `InstagramIcon`, `TikTokIcon`. Postać dostępności w komponencie paska, `aria-hidden`.

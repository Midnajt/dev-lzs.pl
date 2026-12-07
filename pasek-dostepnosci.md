# Pływający pasek: dostępność + Facebook

Kontekst do promptu przy budowie **lzs.pl**. To opis działającego paska na rzadowyprogramklub.pl (wzór z lzs.pl: te same osiem narzędzi). Twarde reguły dla agenta są w `rules/frontend.mdc`. Kod źródłowy **nie jest** w tym zestawie — przy implementacji skopiuj pliki z repo wzorca (ścieżki na końcu).

## Po co

Przy prawej krawędzi okna, pod nagłówkiem, stoją dwa kwadraty 52×52 px:

1. **Facebook** — link do profilu (`site.facebook`), nowa karta.
2. **Dostępność** — otwiera panel „Narzędzia dostępności”.

Panel wsuwa się z prawej. Przycisk jedzie razem z nim i zostaje przy lewej krawędzi okienka. Facebook **zostaje przy krawędzi ekranu**. Na wąskim widoku, gdy otwarta jest szuflada menu, cały rząd znika, żeby nie nachodził na hamburger i listę.

## Układ

```
          prawa krawędź okna
                 |
  top 140px  [ FB 52×52 ]
  8 px odstępu
  top 200px  [ przycisk 52×52 ] [ panel 280 px, gdy otwarty ]
                 |
```

- Kotwicznik `nav.a11y-toolbar`: `position: fixed; top: 0; right: 0; z-index: 1102; width: 0; height: 0; overflow: visible; pointer-events: none`. **Bez `transform`** — inaczej `position: fixed` Facebooka liczy się względem paska, a nie okna, i ikona jedzie z panelem.
- Facebook `.a11y-toolbar__facebook`: `position: fixed; top: 140px; right: 0`. Tło `--color-facebook` (`#1877f2`), hover `--color-facebook-dark` (`#0d65d9`). Zaokrąglenie tylko od strony strony: `12px 0 0 12px`. Cień `-8px 10px 24px rgba(15, 35, 65, 0.22)`.
- Slajd `.a11y-toolbar__slide`: `position: fixed; top: 200px; right: 0; width: min(280px, calc(100vw - 68px))`. Zamknięty: `transform: translateX(100%)`. Otwarty (`.a11y-toolbar.is-open`): `translateX(0)`. Czas 0,45 s, krzywa `cubic-bezier(0.22, 1, 0.36, 1)`.
- Przycisk `.a11y-toolbar__toggle`: `position: absolute; top: 0; right: 100%` **w slajdzie**, więc sunie z panelem. Tło granat `#0f2341`, czerwona kreska u dołu (`inset 0 -3px 0 #c8102e`). Ikona postaci (biała, 30×30 w przycisku).
- Panel `.a11y-toolbar__panel`: białe tło, `border-radius: 0 0 0 16px`, `max-height: calc(100svh - 216px)`, overflow auto. Tytuł sticky, ten sam pas co przycisk (granat, 52 px, czerwona kreska, 14 px, waga 700).
- `pointer-events: none` na kotwiczniku i zamkniętym slajdzie; `pointer-events: auto` na Facebooku, przycisku i otwartym panelu — żeby niewidoczny slajd nie przejmował klików.

Przy oknie ~1112 px: zamknięty Facebook i przycisk mają left 1045 (przy `clientWidth` 1097). Po otwarciu Facebook zostaje na 1045, przycisk schodzi na ~765, panel left ~817, width 280, right przy krawędzi okna. Przy 390 px otwarty panel ma width `100vw - 68px` (mieści się; `scrollWidth` zostaje 390). Hamburger (góra belki) i przycisk (y 200–252) się nie przecinają.

## Narzędzia w panelu

Trzy grupy + reset. Etykiety z locale, nie z JSX.

### Wielkość tekstu

Regulator: minus | `{{value}}%` | plus. Zakres **100–200%**, krok **10%**. `aria-live="polite"` na skali. Na min/max przycisk ma `aria-disabled`.

Skala idzie na `<html>`: klasa `a11y-scaled` i `--a11y-scale` (1.1 … 2). CSS: `html.a11y-scaled { font-size: calc(100% * var(--a11y-scale, 1)); }`. Przy 100% zdejmij klasę i właściwość.

### Wygląd strony (wzajemnie się wykluczają)

Jedno `schema`: `grayscale` | `contrast` | `light` | `null`. Drugie kliknięcie tej samej pozycji gasi tryb.

- **Odcienie szarości** — `filter: grayscale(1)` na main, stopce, mega-menu, lightboxie; nagłówek częściowo, żeby belka została czytelna. Nie nakładaj na sam pasek.
- **Wysoki kontrast** — tło strony `#000`, tekst `#fff`, linki `#ffff40`. Cienie i text-shadow znikają. Kontrolki i `.btn` mają białą obwódkę. `color-scheme: dark` na `html`.
- **Jasne tło** — tło `#fff`, tekst i linki `#000`, obwódki czarne.

Pasek jest w selektorach `:not(.a11y-toolbar):not(.a11y-toolbar *)`, więc w kontraście zostaje granatowy z białą ikoną (da się trafić).

### Czytanie (niezależne od wyglądu)

- **Podkreśl linki** — `html.a11y-underline a:not(.a11y-toolbar a) { text-decoration: underline !important; }`.
- **Czytelna czcionka** — `--font-body` i `--font-display` na Verdana, Arial, Helvetica, sans-serif.

### Reset

Przywraca 100%, `schema: null`, wyłącza podkreślenie i Verdana, **usuwa** klucz z `localStorage`. Gdy stan i tak jest początkowy, przycisk `aria-disabled`.

Włączona pozycja (`.is-active`): jasne tło, granatowy glif na granatowym kafelku, czerwona kreska 3 px z lewej.

## Stan i start bez mignięcia

Klucz: `a11y-tools`. Kształt:

```json
{ "font": 100, "schema": null, "underline": false, "readable": false }
```

`font` snapuj do wielokrotności 10 i tnij do 100–200. Nieznane `schema` → `null`. Przy stanie początkowym nie trzymaj klucza (kasuj).

W `index.html`, **w `<head>` przed Reactem**, ten sam odczyt: jeśli jest zapis, od razu klasy na `document.documentElement`. Inaczej przy odświeżeniu widać chwilę zwykłej strony, potem kontrast.

Komponent React (`AccessibilityToolbar`) czyta stan przy montażu, nakłada go w `useLayoutEffect`, zapisuje przy każdej zmianie.

## Klawiatura, fokus, mobile

- `aria-expanded` na przycisku, `aria-controls="a11y-panel"`.
- Escape: zamknij i `focus()` na przycisk.
- `pointerdown` poza `nav.a11y-toolbar`: zamknij (klik w logo, treść, stopkę).
- Zamknięty panel: atrybut `inert`. Narzędzia i reset: `tabIndex={open ? 0 : -1}`.
- Fokus widoczny: przycisk i Facebook — biały outline w środku; narzędzia — czerwony outline.
- Otwarta szuflada (`.nav.is-open`): `#root:has(.nav.is-open) .a11y-toolbar__facebook` i `__slide` → `visibility: hidden; pointer-events: none`. Po zamknięciu szuflady pasek wraca.
- `prefers-reduced-motion: reduce`: `transition: none` na slajdzie.

Nie wkładaj znaku LZS między Facebooka a przycisk — ta wersja ma tylko te dwa kafelki. Logo LZS jest w stopce / mega-menu, nie w tym rzędzie.

## Kolory i typografia paska

| Element | Wartość |
| --- | --- |
| Przycisk, tytuł panelu | tło `#0f2341`, tekst biały, kreska `#c8102e` |
| Hover przycisku | `#2b4170` |
| Facebook | `#1877f2` / hover `#0d65d9` |
| Etykiety grup | 11 px, uppercase, tracking 0.12 em, kolor akcentu |
| Lista narzędzi | 14 px, waga 600, min-height 40 px |
| Krój paska | Segoe UI 16 px (nie dziedziczy skali strony) |
| Czas slajdu | 0,45 s |

## Klucze i18n (`pl.json` → `a11y.*`)

```json
{
  "a11y": {
    "toolbar": "Pasek narzędzi dostępności",
    "title": "Narzędzia dostępności",
    "textSize": "Wielkość tekstu",
    "look": "Wygląd strony",
    "reading": "Czytanie",
    "scale": "{{value}}%",
    "open": "Otwórz pasek narzędzi",
    "close": "Zamknij pasek narzędzi",
    "increase": "Powiększ tekst",
    "decrease": "Pomniejsz tekst",
    "grayscale": "Odcienie szarości",
    "contrast": "Wysoki kontrast",
    "light": "Jasne tło",
    "underline": "Podkreśl linki",
    "readable": "Czytelna czcionka",
    "reset": "Resetuj"
  }
}
```

Etykieta Facebooka: `footer.facebookLabel` (na lzs.pl zmień tekst na profil LZS, nie Programu KLUB). URL wyłącznie z `site.facebook`.

## Montaż w aplikacji

- Render w `App.tsx` obok nagłówka i stopki (jeden pasek na całą SPA).
- Style: `client/src/styles/a11y.css`, import w `index.css`.
- Tokeny Facebooka i granatu w `:root` **oraz** `theme.ts`.
- Boot-skrypt w `client/index.html` (ten sam klucz `a11y-tools`).

## Pliki wzorca do skopiowania przy implementacji

Repo: rzadowyprogramklub.pl (nie kopiuj ich do tego zestawu z góry — bierz świeżą wersję, gdy stawiasz lzs.pl).

| Plik | Rola |
| --- | --- |
| `client/src/components/layout/AccessibilityToolbar.tsx` | Stan, localStorage, panel, Facebook |
| `client/src/styles/a11y.css` | Klasy na `html`, układ paska |
| `client/src/components/icons/FacebookIcon.tsx` | Ikona w kafelku |
| `client/index.html` | Skrypt boot w `<head>` |
| `client/src/i18n/locales/pl.json` | Blok `a11y` |
| `client/src/App.tsx` | `<AccessibilityToolbar />` |
| `client/src/config/site.ts` | `facebook` |

Na lzs.pl podmień `site.facebook` na profil Krajowego Zrzeszenia i etykietę aria. Reszta zachowania zostaje.

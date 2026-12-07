# Paleta lzs.pl

Zmierzona 7 grudnia 2026 na żywej [https://lzs.pl/](https://lzs.pl/) (WordPress + Nectar/Salient). To computed style, nie zgadywanie.

Cel nowej strony: **odświeżenie** — te same zielenie brandu, nowy schludny układ. Nie kopiuj czarnego hero Visual Composera ani zatłoczenia obecnej produkcji.

Hexy trzymaj w `client/src/config/theme.ts` i w `:root` w `client/src/index.css`. Nie rozrzucaj ich w komponentach.

## Tokeny

| Token | Hex | Skąd na produkcji | Rola na nowej stronie |
| --- | --- | --- | --- |
| `--color-accent` | `#417212` | `.nectar-button.accent-color`, zielone pasy (CTA „Organizator”, „Program Klub 2026”) | Przyciski, kreska paska dostępności, aktywne stany, akcent w menu |
| `--color-accent-dark` | `#2e5410` | Ciemniejszy cień `#417212` (hover; na WP nie ma osobnego tokenu) | Hover przycisków |
| `--color-accent-soft` | `#26a82d` | `--moove-gdpr-primary-colour`, część linków wtyczek | Jaśniejszy zielony (RODO, sukces, drugi akcent). Nie jako tło całych sekcji |
| `--color-page` | `#ffffff` | `body` | Tło strony |
| `--color-header` | `#ffffff` | `#header-outer` | Belka nawigacji |
| `--color-text` | `#444444` | nagłówki `h2`/`h3` | Tytuły i główny tekst (czytelniejszy niż body WP) |
| `--color-text-muted` | `#676767` | `body` color | Lead, podpisy, menu |
| `--color-nav` | `#555555` | linki w belce | Linki nawigacji |
| `--color-footer` | `#000000` | `#footer-outer`, `#copyright` | Stopka |
| `--color-white` | `#ffffff` | — | Tekst na zieleni i na stopce |
| `--color-black` | `#000000` | — | Stopka, kontrast a11y |
| `--color-facebook` | `#1877f2` | standard FB | Kafelek Facebooka |
| `--color-facebook-dark` | `#0d65d9` | — | Hover Facebooka |
| `--color-surface` | `#f4f6f1` | nowy (lekko zielonkawy off-white) | Karty, tło regulatora a11y |
| `--color-border` | `rgba(65, 114, 18, 0.18)` | nowy | Linie, obwódki |

Krój: `--font-display` = `--font-body` = `"Segoe UI", system-ui, sans-serif`. Produkcja ma Open Sans — na start **nie** dokładaj webfontu.

`color-scheme: only light` na `:root`.

Próbki hex: `podglad-kolorow.html` w korzeniu repo.

## Pasek dostępności

Na obecnej lzs.pl wtyczka Pojo, przycisk niebieski. Na nowej stronie układ z `DOCS/pasek-dostepnosci.md`, kolor przycisku i tytułu panelu = **`#417212`**, kreska u dołu ciemniejsza zieleń `#2e5410`. Facebook zostaje `#1877f2`.

## Czego nie przenosić

- Czerwień `#c8102e` i granat `#0f2341` z rzadowyprogramklub.pl
- Czarne pełnoekranowe hero i żółty `#eeee22` z przycisku „Ubezpieczenie”
- Presety Gutenberg (`--wp--preset--color--vivid-green-cyan` itd.) — to nie brand LZS

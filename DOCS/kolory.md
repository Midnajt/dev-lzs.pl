# Paleta lzs.pl

Od 8 grudnia 2026 nowa strona bierze kolory z [LZS_DESIGN_SYSTEM.md](LZS_DESIGN_SYSTEM.md), nie ze zmierzonej zieleni WordPressa `#417212`.

Hexy trzymaj w `client/src/config/theme.ts` i w `:root` w `client/src/index.css`. Nie rozrzucaj ich w komponentach.

## Tokeny

| Token | Hex | Rola |
| --- | --- | --- |
| `--forest` / `--color-forest` / `--color-accent-dark` | `#102C23` | Hover, aktywne menu, tekst na limonce i szałwii |
| `--color-accent` / `--green-text` | `#006D36` | Mały biały tekst: przyciski, skip-link, pasek dostępności |
| `--green` / `--color-accent-soft` | `#008B45` | Duże pola marki i kafle. Nie jako tło małego białego tekstu |
| `--forest-tile` | `#153B2C` | Ciemny kafel |
| `--green-tile` | `#008747` | Zielony kafel |
| `--lime` | `#C5F34D` | Wyróżnienia. Tekst na limonce: forest |
| `--sage` | `#94B7A0` | Kafel pomocniczy. Tekst: forest |
| `--pale` | `#DCE7DC` | Sekcje pomocnicze |
| `--canvas` / `--color-page` | `#F3F5F1` | Tło strony |
| `--color-header` / `--color-surface` | `#FFFFFF` | Belka i karty |
| `--graphite` / `--color-text` | `#171A18` | Tekst główny |
| `--color-text-muted` / `--color-nav` | `#52655A` | Metadane i linki belki |
| `--color-border` | `#DCE5D8` | Separatory |
| `--dark` / `--color-footer` | `#20332A` | Stopka |
| `--color-facebook` | `#1877F2` | Kafelek Facebooka |
| `--color-facebook-dark` | `#0D65D9` | Hover Facebooka |
| `--color-x` | `#000000` | Kafelek X |
| `--color-x-dark` | `#171A18` | Hover X (ten sam hex co `--graphite`) |
| `--color-instagram` | `#C13584` | Kafelek Instagrama, płaski fiolet |
| `--color-instagram-dark` | `#A12C6E` | Hover Instagrama |
| `--color-tiktok` | `#111111` | Kafelek TikToka |
| `--color-tiktok-dark` | `#000000` | Hover TikToka |

Krój: nagłówki Manrope (`--font-display`), tekst Inter (`--font-body`). Pliki z `@fontsource-variable`, bez Google Fonts. Polskie znaki są w podzbiorze latin-ext.

`color-scheme: only light` na `:root`.

Focus: obrys 3 px, offset 3 px, kolor forest.

Próbki hex: `podglad-kolorow.html` w korzeniu repo.

## Pasek dostępności

Pasek jest w etapie 4: stos Facebook, X, Instagram i TikTok, a pod nim przycisk dostępności. Przycisk i tytuł panelu = `#006D36` (`--color-accent`), kreska i hover `#102C23` (`--color-forest`). Social bierze tokeny z tabeli wyżej. Szczegóły: `DOCS/pasek-dostepnosci.md`.

## Czego nie przenosić

- Starej zieleni produkcji `#417212` / `#2e5410` / `#26a82d`
- Czerwieni `#c8102e` i granatu `#0f2341` z rzadowyprogramklub.pl jako kolorów interfejsu (znak Programu w pasku partnerów zostaje)
- Czarnego pełnoekranowego hero i żółtego `#eeee22` z przycisku „Ubezpieczenie”
- Presetów Gutenberg — to nie brand LZS

## Układ C (afisz)

Tylko `.home-c`. Reszta strony zostaje przy zieleni z tabeli wyżej.

| Token | Hex | Rola |
| --- | --- | --- |
| `--c-green` | `#006D36` | Duże pole z białym tekstem (mała biel na `#008B45` nie trzyma kontrastu) |
| `--c-green-bright` | `#008B45` | Pasek trójkolorowy, bez małego białego tekstu |
| `--c-yellow` | `#F5C518` | Słońce z godła. Tekst: `#102C23`. To nie `#eeee22` |
| `--c-red` | `#A32035` | Czerwień flagi LZS, biały tekst. To nie `#c8102e` Programu KLUB |
| `--c-paper` | `#F6F3EA` | Tło papieru między polami |
| `--c-ink` | `#102C23` | Tekst afisza na papierze i na żółci |
| `--c-muted` | `#3D4F45` | Metadane afisza |
| `--c-line` | `#E0D8C8` | Kreski afisza |
| `--c-white` | `#FFFFFF` | Tekst na zieleni i czerwieni |

## Układ D (kronika)

Tylko `.home-d`. Navbar, stopka i pozostałe układy zostają przy swoich tokenach.

| Token | Hex | Rola |
| --- | --- | --- |
| `--d-night` | `#161311` | Lewa strona rozkładówki i pasek liczb. Tekst: `#F4EFE8` |
| `--d-bone` | `#F4EFE8` | Papier kroniki |
| `--d-ink` | `#241C16` | Tekst na papierze |
| `--d-copper` | `#8E3F22` | Numery, miesiące, etykiety teczek. Tylko na papierze (na nocy nie trzyma kontrastu) |
| `--d-copper-line` | `#C46B45` | Kropka w pasku liczb, na nocy. Nie jako mały tekst na papierze |
| `--d-muted` | `#5E534C` | Daty i miejsca na papierze |
| `--d-mist` | `#CBBFB4` | Lead i etykiety na nocy |
| `--d-line` | `#E4D9CC` | Kreski na papierze |

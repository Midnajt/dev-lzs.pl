# Szkielet produkcji: belka, social, wtyczki, stopka

Źródło: HTML [https://lzs.pl/](https://lzs.pl/) 8 grudnia 2026. Silnik: WordPress 7.1.5, motyw **Salient / Nectar**, Visual Composer.

Decyzje zbiorcze: [00-decyzje.md](00-decyzje.md).

## Menu główne (kolejność z belki)

| Etykieta na WP | URL produkcji | Hash nowej SPA |
| --- | --- | --- |
| Strona główna | `https://lzs.pl/` | `#` |
| Aktualności | `https://lzs.pl/index.php/aktualnosci/` (także `/aktualnosci/`) | `#/aktualnosci` |
| Komunikaty | `https://lzs.pl/komunikaty-i-wyniki/` | `#/komunikaty` |
| Regulaminy | `https://lzs.pl/regulamin-imprez/` | `#/regulaminy` |
| Kalendarz | `https://lzs.pl/kalendarz/` | `#/kalendarz` |
| Galerie | `https://lzs.pl/galerie-2026/` | `#/galerie` |
| Kontakt | `https://lzs.pl/kontakt/` | `#/kontakt` |

Belka jest biała, linki szare (`#555`). Logo: `wp-content/uploads/2026/02/logo-1-1-2026_2.png` (w repo znak jest w `logos/`).

## Social w belce (ikony, nowa karta)

Zmierzone w HTML home, nie zgadywane:

| Sieć | URL |
| --- | --- |
| X (Twitter) | `https://x.com/lzs_pl?s=20` |
| Facebook | `https://www.facebook.com/KrajoweZrzeszenieLZS/?fref=ts` |
| Instagram | `https://www.instagram.com/ludowe_zespoly_sportowe/` |
| TikTok | `https://www.tiktok.com/@lzs_pl` |

W HTML home jest **drugi** Facebook: `https://www.facebook.com/profile.php?id=61586562795208` — nie w belce. Do decyzji, czy to ten sam profil KZ, czy osobny.

## Pływające elementy (nie belka)

- **Pojo Accessibility** — niebieski przycisk postaci z prawej. Na nowej stronie: własny pasek, zieleń `#417212` ([`DOCS/pasek-dostepnosci.md`](../pasek-dostepnosci.md)).
- **Moove GDPR Cookie Compliance** — panel ciasteczek RODO.
- Contact Form 7 jest załadowany w CSS, na home nie ma widocznego formularza POST.

## Stopka

Czarna (`#footer-outer`, `#copyright`). Tekst: `© 2026 Krajowe Zrzeszenie LZS` + te same cztery ikony social.

Trzy zielone CTA powtórzone pod treścią / w stopkowych blokach:

| Etykieta | URL |
| --- | --- |
| Imprezy Centralne | `https://lzs.pl/index.php/imprezy-centralne/` |
| Wojewódzkie Zrzeszenia | `https://lzs.pl/index.php/wojewodzkie-zrzeszenia/` |
| Do Pobrania | `https://lzs.pl/index.php/do-pobrania/` |

Linki `index.php/…` to aliasy Salient — kanoniczne slugi są bez `index.php`.

## Wtyczki i warstwy, których nowa SPA nie dziedziczy

- Photo Gallery (albumy)
- TablePress (tabele komunikatów i regulaminów)
- Salient Nectar Slider (hero)
- WP Fastest Cache (minifikacja CSS)
- `old.lzs.pl` — osobny host, link z produkcji
- `https://igrzyskakzlzs.pl` — osobna domena igrzysk

## Czego nie przenosić automatycznie

- Czarnego pełnoekranowego slidera Nectar
- Niebieskiego przycisku Pojo
- Warstwy Visual Composer / Salient
- Drugiego profilu Facebook bez potwierdzenia, który to jest

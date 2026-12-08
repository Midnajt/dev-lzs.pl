# Fakty instytucjonalne (do przyszłego `site.ts`)

Zmierzona produkcja 8 grudnia 2026. Nie zgadywać. W `client/src/config/site.ts` są na razie nazwa, URL, infolinia i godziny — **brak** adresu, NIP, faxu, e-maila ogólnego i social.

Decyzje: [00-decyzje.md](00-decyzje.md). Osoby: [09-kontakt.md](09-kontakt.md).

## Krajowe Zrzeszenie LZS

| Pole | Wartość z produkcji | Źródło |
| --- | --- | --- |
| Nazwa | Krajowe Zrzeszenie LZS (dłużej: Krajowe Zrzeszenie Ludowe Zespoły Sportowe) | belka, `/kim-jestesmy/` |
| URL | `https://lzs.pl` | — |
| Adres | ul. S. Krzyżanowskiego 46a, 01-220 Warszawa | `/kontakt/`, RODO |
| Tel./fax | 22 631-99-19 | `/kontakt/` |
| NIP | 522 00 10 078 | `/kontakt/` |
| E-mail ogólny | `lzs@lzs.pl` | `/kontakt/`, polityka prywatności |
| e-Doręczenia | `AE:PL-63713-16566-GVRSE-40` | `/kontakt/` |
| Infolinia | `667 099 565` / `+48667099565` | home; już w `site.ts` |
| Godziny infolinii | pon.–pt. 10:00–15:00 (na WP: „10.00 – 15.00”) | home; już w `site.ts` |
| Administrator strony | `admin@lzs.pl` | `/kontakt/` |
| Administrator danych (RODO) | KZ LZS, ten sam adres i `lzs@lzs.pl` | `/polityka-prywatnosci/` |

## Social (belka)

| Sieć | URL |
| --- | --- |
| X | `https://x.com/lzs_pl?s=20` |
| Facebook | `https://www.facebook.com/KrajoweZrzeszenieLZS/?fref=ts` |
| Instagram | `https://www.instagram.com/ludowe_zespoly_sportowe/` |
| TikTok | `https://www.tiktok.com/@lzs_pl` |

Drugi Facebook w HTML home: `https://www.facebook.com/profile.php?id=61586562795208` — do potwierdzenia.

## Czego tu nie robić w tej turze

Nie uzupełniać `site.ts`. Ten plik jest źródłem faktów na później, po decyzji w [00-decyzje.md](00-decyzje.md).

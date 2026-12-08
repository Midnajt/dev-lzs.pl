# Mapa stron lzs.pl

Źródło: belka i strona główna żywej [https://lzs.pl/](https://lzs.pl/) (7 grudnia 2026). To inwentaryzacja do odświeżenia, nie treść 1:1 do wklejenia.

Pełna mapa **obecnej** WordPressowej produkcji (80 stron, fakty, PDF-y, 16 WZ) i tabela decyzji „przenieść / zostawić”: [`current-map-site/00-decyzje.md`](current-map-site/00-decyzje.md). Ten plik zostaje mapą **nowej** SPA.

## Menu główne (kolejność z belki)

| Etykieta | Hash startowy | Uwagi |
| --- | --- | --- |
| Strona główna | `#` | Hero, CTA, aktualności, infolinia, 16 zrzeszeń |
| Aktualności | `#/aktualnosci` | Lista wpisów; na produkcji WP blog |
| Komunikaty | `#/komunikaty` | Osobna pozycja menu — nie spajać z aktualnościami bez pytania |
| Regulaminy | `#/regulaminy` | Dokumenty, nie Regulamin Programu KLUB z tamtej strony |
| Kalendarz | `#/kalendarz` | Zawody / terminy |
| Galerie | `#/galerie` | Zdjęcia (nie mylić z galerią Programu KLUB) |
| Kontakt | `#/kontakt` | Adres KZ LZS, infolinia, e-mail |

Social w belce (ikony, `target="_blank"`): X (Twitter), Facebook, Instagram, TikTok. **URL-e weź z produkcji** (`site.ts`) — nie zgaduj i nie wstawiaj profilu Rządowego Programu KLUB.

## Strona główna — bloki z produkcji

- Logo KZ LZS (plik z `logos/`, na produkcji też `https://lzs.pl/wp-content/uploads/2026/02/logo-1-1-2026_2.png`).
- Hero (nowa SPA): cztery trwałe fakty z `/kim-jestesmy/` — **1946** (Czarnowąsy), **16** WZ, **200 tys.** osób, **350+** olimpijczyków. Nie wstawiać tu „7 751 dofinansowanych” (Program KLUB, liczba zmienna) ani dat zawodów.
- CTA zielone `#006D36`: **Organizator**, **Program „Klub” 2026** (drugi prowadzi na stronę programu — ustal href z produkcji).
- Pas statystyk na WP: m.in. „7 751 klubów objętych dofinansowaniem”, „Wyniki naboru wniosków” — nie twardo kodować na hero.
- Infolinia: **667 099 565**, godz. 10:00–15:00 (ten sam numer co na Programie KLUB).
- Lista zawodów / zaproszeń (warcaby, podnoszenie ciężarów, kolarstwo przełajowe, tenis stołowy — daty grudzień 2026; nie twardo koduj kalendarza na zawsze).
- Najnowsze aktualności (3–4 karty).
- **16 Wojewódzkich Zrzeszeń LZS** — partnerzy statutowi, kontakt.
- Przyciski pomocnicze na produkcji: Facebook, Ubezpieczenie (czarne, drugi z żółtym tekstem — na nowej stronie nie kopiuj żółtego `#eeee22`; Ubezpieczenie tylko jeśli klient potwierdzi).

## Kontakt / fakty do `site.ts`

- Nazwa: Krajowe Zrzeszenie LZS
- URL: `https://lzs.pl`
- Infolinia: `+48667099565` / wyświetlanie `667 099 565`
- Godziny: pon.–pt. 10:00–15:00
- Adres: uzupełnij z produkcji / stopki (nie zgaduj ulicy)
- Facebook i pozostałe social: href z belki produkcji

## Granice treści

- Nie zaciągaj pełnych artykułów, PDF-ów regulaminów ani galerii WP 1:1.
- Nie mieszaj treści Programu KLUB (AMODIT, nabór 2–30 marca) z lzs.pl, poza CTA „Program Klub 2026” jako linkiem zewnętrznym.

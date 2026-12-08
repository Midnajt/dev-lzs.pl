# Galerie

Belka „Galerie” prowadzi na [https://lzs.pl/galerie-2026/](https://lzs.pl/galerie-2026/) (nie na `/galerie/`).

Hash SPA: `#/galerie`. `.htaccess` przekierowuje `/galerie`, **nie** `/galerie-2026/`.

Wtyczka: **Photo Gallery** (albumy ze strzałkami „z N”). Nie mylić z galerią Programu KLUB.

## Strony-lata (osobne WP pages)

| Rok | URL |
| --- | --- |
| 2026 | `/galerie-2026/` |
| 2025 | `/galerie-2025/` |
| 2024 | `/galerie-2024/` |
| 2023 | `/galerie-2023/` |
| 2022 | `/galerie-2022/` |
| 2021 | `/galerie-2021/` |
| 2020 | `/galerie-2020/` |
| 2019 | `/galerie-2019/` |
| 2018 | `/galerie-2018/` |
| 2017 | `/galerie-2017/` |
| 2016 | `/galerie-2016/` |

Na każdej stronie pasek lat + „Galerie archiwalne”.

## Albumy 2026 (18)

Liczba przy albumie to liczba zdjęć w karuzeli wtyczki.

| Impreza | Zdjęć (ok.) |
| --- | --- |
| Mistrzostwa KZ LZS w Badmintonie — Olsztyn, 14–15.11.2026 | 49 |
| II Mistrzostwa KZ LZS w Taekwondo Olimpijskim — Świnoujście, 13–15.11.2026 | 39 |
| Mistrzostwa KZ LZS w Biegach Przełajowych — Żerków, 23–24.10.2026 | 24 |
| XXXI Ogólnopolskie Masowe Biegi Przełajowe im. Świątka — Wolbórz, 03.10.2026 | 29 |
| XXX Cross Trzeźwości — Suchowola, 27.09.2026 | 45 |
| XXVI Otwarte Mistrzostwa KZ LZS w Kajakarstwie — Trzcianka, 12.09.2026 | 49 |
| Finał Centralny 42. Turnieju chłopców „Piłkarska Kadra Czeka” — Słubice, 09–12.07.2026 | 47 |
| Finał Centralny 26. Turnieju dziewcząt „Piłkarska Kadra Czeka” — Zamość, 05–08.07.2026 | 57 |
| V Turniej Mini Piłki Nożnej 10-latków „Wakacje z Piłką” — Siedlce, 5–7.07.2026 | 65 |
| Finał 15. Mała PKCzeka chłopców — Reńska Wieś, 30.06–03.07.2026 | 35 |
| Finał 15. Mała PKCzeka dziewcząt — Margonin, 27–30.06.2026 | 54 |
| Mistrzostwa KZ LZS U18/U20/U23 w LA — Zamość, 12–14.06.2026 | 36 |
| Mistrzostwa kolarstwa szosowego mężczyzn do lat 14 i 16 — Turawa, 06–07.06.2026 | 25 |
| Mistrzostwa kolarstwa górskiego — Mrągowo, 5–6.06.2026 | 51 |
| Mistrzostwa kolarstwa torowego — Kalisz, 04.06.2026 | 30 |
| Mistrzostwa kolarstwa szosowego juniorów „Złote Koło” — Dobczyce, 29–31.05.2026 | 41 |
| LZS Aktywna Wieś „Sport – Rekreacja – Relaks” — Mielno 2026 | 41 |
| Otwarte Mistrzostwa KZ LZS we wrotkarstwie szybkim — Tomaszów Lubelski, 01–02.05.2026 | 48 |
| Otwarte Mistrzostwa KZ LZS w biegach narciarskich — Tomaszów / Siwa Dolina, 06.01.2026 | 54 |

(W HTML 2026 widać 19 bloków albumów; Mielno i wrotkarstwo są osobno.)

Rok 2025 ma analogiczną, dłuższą listę (strona HTML ~770 KB).

## Pytania do decyzji

- Czy nowa galeria to wybrane albumy 2026, czy cała dekada?
- Gdzie leżą pliki (CDN / `public/` / zostają na WP)? SPA bez backendu nie obsłuży wtyczki Photo Gallery.
- 301: `/galerie-2026/` i `/galerie-2025/` → `#/galerie`?

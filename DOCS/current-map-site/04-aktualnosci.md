# Aktualności (blog WordPress)

Decyzje: [00-decyzje.md](00-decyzje.md). Brief: **nie** zaciągać pełnych artykułów 1:1.

## Skala

| Źródło | Liczba (8.12.2026) |
| --- | --- |
| REST `GET /wp-json/wp/v2/posts` | **2467** (`X-WP-Total`) |
| Kategoria `lzs` — „Aktualności KZ Ludowych Zespołów Sportowych” | 2364 |
| Kategoria `wasza-historia` | 12 |
| Kategoria `zielone-bractwo-dla-niepodleglej` | 94 |

Wpisy idą pod `/YYYY/MM/DD/slug/`. Lista: `/aktualnosci/` i `/index.php/aktualnosci/`. RSS: [https://lzs.pl/feed/](https://lzs.pl/feed/) (kanał `pl-PL`, generator WP 7.1.5).

Nowa SPA ma stub `#/aktualnosci`. Redirect w `.htaccess`: `/aktualnosci` → `#/aktualnosci`. Ścieżka `/index.php/aktualnosci/` i permalinki datowane **nie** są pokryte.

## Próbka najnowszych (RSS / REST, 2.12.2026)

| Data | Tytuł | URL |
| --- | --- | --- |
| 2026-12-02 | Halowa Olimpiada Lekkoatletyczna rocznika 2013-1015 – Spała 2026. 59 medali… | `/2026/12/02/halowa-olimpiada-…/` |
| 2026-12-02 | Programy infrastrukturalne MSiT na 2027 rok | `/2026/12/02/programy-infrastrukturalne-msit-na-2027-rok/` |
| 2026-12-02 | XIII Międzynarodowy Memoriał im. Witka Prociaka i Patryka Żymańczyka w zapasach | `/2026/12/02/xiii-miedzynarodowy-memorial-…/` |
| 2026-12-02 | Celina Janke – złoto, Katarzyna Czerniejewska – brąz – ME kadetów taekwondo | `/2026/12/02/celina-janke-…/` |
| 2026-12-02 | XXXVII Memoriał im. Dąbrowskich w zapasach – Białystok 2026 | `/2026/12/02/xxxvii-memorial-im-dabrowskich-…/` |

Autor w RSS: „KZ LZS”. Komentarze na postach są wyłączone (`comment_status: closed`).

## Typ treści

Relacje z zawodów, medale klubów Zrzeszenia, komunikaty MSiT, gale jubileuszowe, programy. Zdjęcie wyróżniające + HTML w treści. To **nie** jest ten sam zbiór co tabele PDF w [05-komunikaty.md](05-komunikaty.md).

## Pytania do decyzji (kolumna w 00-decyzje)

- Czy nowa strona pokazuje tylko N najnowszych (statycznie / JSON w `public/content/`), czy cały archiwum?
- Czy stare permalinki `/2026/12/02/…` dostają 301 na `#/aktualnosci` (utrata deep linku), czy zostają na WP / osobnym hoście?
- Czy kategorie „Wasza historia” i „Zielone Bractwo” wchodzą do aktualności, do archiwum, czy giną?

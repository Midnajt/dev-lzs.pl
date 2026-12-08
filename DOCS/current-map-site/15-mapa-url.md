# Mapa URL: WordPress → hash SPA

Kanoniczne hashe, grupy menu i slugi do przekierowań 301 są w [`client/src/config/pages.ts`](../../client/src/config/pages.ts). Ten plik zostaje inwentarzem produkcji. Sitemap i `client/public/.htaccess` generują się z manifestu (także alias `index.php/…` i wpisy `/RRRR/MM/DD/slug/` → `#/aktualnosci/<slug>`). Trzy puste strony (`test-glownej`, `strona-w-przygotowaniu`, stub igrzysk 2022) idą 301 na `/#`, bez widoku.

80 opublikowanych stron WP (`X-WP-Total: 80`, jedna strona wyników REST). Poza siedmioma widokami belki reszta ma zagnieżdżony hash i na razie szkielet tytułu.

`.htaccess` nowej strony ([`client/public/.htaccess`](../../client/public/.htaccess)):

```
/aktualnosci  → #/aktualnosci
/komunikaty   → #/komunikaty
/regulaminy   → #/regulaminy
/kalendarz    → #/kalendarz
/galerie      → #/galerie
/kontakt      → #/kontakt
```

**Luka:** produkcja używa `komunikaty-i-wyniki`, `regulamin-imprez`, `galerie-2026` (plus `galerie-2016`…`2025`) i często aliasu `index.php/…`. Te ścieżki przy wrzucie `dist/` na `public_html` spadną na `#/404`, dopóki nie dopiszesz reguł albo nie zostawisz starych plików.

Permalinki aktualności `/2026/12/02/slug/` też nie są pokryte.

## Menu belki

| Slug WP | URL kanoniczny | Hash SPA | `.htaccess` dziś |
| --- | --- | --- | --- |
| `strona-glowna` | `/` | `#` | — |
| `aktualnosci` | `/aktualnosci/` oraz `/index.php/aktualnosci/` | `#/aktualnosci` | tylko `/aktualnosci` |
| `komunikaty-i-wyniki` | `/komunikaty-i-wyniki/` | `#/komunikaty` | **brak** (jest `/komunikaty`) |
| `regulamin-imprez` | `/regulamin-imprez/` | `#/regulaminy` | **brak** (jest `/regulaminy`) |
| `kalendarz` | `/kalendarz/` | `#/kalendarz` | zgadza się |
| `galerie-2026` | `/galerie-2026/` | `#/galerie` | **brak** (jest `/galerie`) |
| `kontakt` | `/kontakt/` | `#/kontakt` | zgadza się |

## Pełna lista 80 stron WP

Kolumna „Plik mapy” = gdzie jest opis. Hash pusty = brak widoku w SPA.

### Home, menu, kontakt

| Slug | Plik mapy | Hash |
| --- | --- | --- |
| `strona-glowna` | [02](02-strona-glowna.md) | `#` |
| `aktualnosci` | [04](04-aktualnosci.md) | `#/aktualnosci` |
| `komunikaty-i-wyniki` | [05](05-komunikaty.md) | `#/komunikaty` |
| `regulamin-imprez` | [06](06-regulaminy.md) | `#/regulaminy` |
| `kalendarz` | [07](07-kalendarz.md) | `#/kalendarz` |
| `kontakt` | [09](09-kontakt.md) | `#/kontakt` |

### Galerie

| Slug | Plik | Hash |
| --- | --- | --- |
| `galerie-2026` | [08](08-galerie.md) | `#/galerie` |
| `galerie-2025` | [08](08-galerie.md) | |
| `galerie-2024` | [08](08-galerie.md) | |
| `galerie-2023` | [08](08-galerie.md) | |
| `galerie-2022` | [08](08-galerie.md) | |
| `galerie-2021` | [08](08-galerie.md) | |
| `galerie-2020` | [08](08-galerie.md) | |
| `galerie-2019` | [08](08-galerie.md) | |
| `galerie-2018` | [08](08-galerie.md) | |
| `galerie-2017` | [08](08-galerie.md) | |
| `galerie-2016` | [08](08-galerie.md) | |

### Organizacja

| Slug | Plik | Hash |
| --- | --- | --- |
| `o-nas` | [10](10-organizacja.md) | |
| `kim-jestesmy` | [10](10-organizacja.md) | |
| `statut` | [10](10-organizacja.md) | |
| `wladze` | [10](10-organizacja.md) | |
| `historia` | [10](10-organizacja.md) | |
| `dokumentacja-kz-lzs` | [10](10-organizacja.md) | |
| `dzialalnosc-organow-statutowych` | [10](10-organizacja.md) | |
| `wykaz-umow-zawartych-przez-kz-lzs` | [10](10-organizacja.md) | |
| `zakupy` | [10](10-organizacja.md) | |

### 16 WZ + hub

| Slug | Plik |
| --- | --- |
| `wojewodzkie-zrzeszenia` | [11](11-wojewodzkie-zrzeszenia.md) |
| `dolnoslaskie` | [11](11-wojewodzkie-zrzeszenia.md) |
| `kujawsko-pomorskie` | [11](11-wojewodzkie-zrzeszenia.md) |
| `lubelskie` | [11](11-wojewodzkie-zrzeszenia.md) |
| `lubuskie` | [11](11-wojewodzkie-zrzeszenia.md) |
| `lodzkie` | [11](11-wojewodzkie-zrzeszenia.md) |
| `malopolskie` | [11](11-wojewodzkie-zrzeszenia.md) |
| `mazowieckie` | [11](11-wojewodzkie-zrzeszenia.md) |
| `opolskie` | [11](11-wojewodzkie-zrzeszenia.md) |
| `podkarpackie` | [11](11-wojewodzkie-zrzeszenia.md) |
| `podlaskie` | [11](11-wojewodzkie-zrzeszenia.md) |
| `pomorskie` | [11](11-wojewodzkie-zrzeszenia.md) |
| `slaskie` | [11](11-wojewodzkie-zrzeszenia.md) |
| `swietokrzyskie` | [11](11-wojewodzkie-zrzeszenia.md) |
| `warminsko-mazurskie` | [11](11-wojewodzkie-zrzeszenia.md) |
| `wielkopolskie` | [11](11-wojewodzkie-zrzeszenia.md) |
| `zachodniopomorskie` | [11](11-wojewodzkie-zrzeszenia.md) |

### Sport i programy

| Slug | Plik |
| --- | --- |
| `nasza-dzialalnosc` | [12](12-sport-i-programy.md) |
| `nasza-dzialalnosc-2` | [12](12-sport-i-programy.md) |
| `sport-powszechny` | [12](12-sport-i-programy.md) |
| `sport-wyczynowy` | [12](12-sport-i-programy.md) |
| `ossm-lzs` | [12](12-sport-i-programy.md) |
| `wiodace-lks` | [12](12-sport-i-programy.md) |
| `imprezy-centralne` | [12](12-sport-i-programy.md) |
| `ogolnopolskie-igrzyska-lzs` | [12](12-sport-i-programy.md) |
| `pilkarska-kadra-czeka` | [12](12-sport-i-programy.md) |
| `ogolnopolski-masowy-turniej-szachowy-o-zlota-wieze` | [12](12-sport-i-programy.md) |
| `wyscig-kolarski-przyjazni-polsko-ukrainskiej` | [12](12-sport-i-programy.md) |
| `wspolzawodnictwo-dzieci-i-mlodziezy` | [12](12-sport-i-programy.md) |
| `uczestnicy-igrzysk` | [12](12-sport-i-programy.md) |
| `konkursy-msit` | [12](12-sport-i-programy.md) |
| `plebiscyty-sportowe-lzs` | [12](12-sport-i-programy.md) |

### Materiały

| Slug | Plik |
| --- | --- |
| `do-pobrania` | [13](13-materialy.md) |
| `druki-i-logotypy-do-pobrania` | [13](13-materialy.md) |
| `broszury-i-ulotki` | [13](13-materialy.md) |
| `banery` | [13](13-materialy.md) |
| `wydawnictwa` | [13](13-materialy.md) |
| `ksiazki` | [13](13-materialy.md) |
| `poradniki` | [13](13-materialy.md) |
| `wiadomosci-sportowe` | [13](13-materialy.md) |
| `polityka-prywatnosci` | [13](13-materialy.md) |
| `umowy-partnerskie` | [13](13-materialy.md) |
| `ubezpieczenia-czlonkow-zrzeszenia-lzs-na-2018-rok` | [13](13-materialy.md) |

### Archiwum / testy

| Slug | Plik |
| --- | --- |
| `archiwum` | [14](14-archiwum.md) |
| `zielone-bractwo-dla-niepodleglej` | [14](14-archiwum.md) |
| `70-lat-plansze-i-wystawy` | [14](14-archiwum.md) |
| `75-lat-plansze-i-wystawy-lzs` | [14](14-archiwum.md) |
| `75-lat-ludowych-zespolow-sportowych-wasza-historia-nasza-historia` | [14](14-archiwum.md) |
| `plebiscyt-na-10-najpopularniejszych-sportowcow-i-5-trenerow-lzs-w-2018-roku` | [14](14-archiwum.md) |
| `plebiscyt-na-10-najpopularniejszych-sportowcow-i-5-trenerow-lzs-w-2019-roku` | [14](14-archiwum.md) |
| `xx-krajowy-zjazd-delegatow-zrzeszenia-ludowe-zespoly-sportowe` | [14](14-archiwum.md) |
| `test-glownej` | [14](14-archiwum.md) |
| `strona-w-przygotowaniu` | [14](14-archiwum.md) |
| `http-www-igrzyskalzs2022-pl` | [14](14-archiwum.md) |

**Suma:** 6 menu (bez galerii-lat) + 11 galerii + 9 organizacji + 17 WZ + 15 sport + 11 materiałów + 11 archiwum = **80**.

## Wpisy (nie strony)

2467 postów pod `/YYYY/MM/DD/slug/` — [04-aktualnosci.md](04-aktualnosci.md). To nie są pozycje z listy `pages`.

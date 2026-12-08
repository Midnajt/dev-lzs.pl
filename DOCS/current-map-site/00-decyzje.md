# Mapa produkcji lzs.pl — decyzje: co przenosimy, co zostawiamy

Ten plik spina katalog `DOCS/current-map-site/`. Opisuje **żywą WordPressową** [https://lzs.pl](https://lzs.pl) (stan 8 grudnia 2026), nie nową SPA.

Nowa strona ma własne hashe i stuby — ich plan jest w [`DOCS/strony.md`](../strony.md). Tutaj jest inwentarz tego, co dziś stoi na produkcji, żeby dało się świadomie zaznaczyć: przenieść, zostawić, zlinkować albo zarchiwizować.

Źródła: REST WP (`/wp-json/wp/v2/pages` — 80 stron; `/posts` — 2467 wpisów), belka i HTML działów, RSS `/feed/`. Nie kopiujemy artykułów, PDF-ów ani galerii 1:1.

## Jak uzupełniać

1. Czytasz wiersz w tabeli poniżej (albo plik szczegółów, gdy potrzebujesz kontekstu).
2. Wpisujesz jedną wartość w kolumnie **Decyzja**.
3. W **Uwagi** dopisujesz wyjątki (np. „tylko 2026”, „fakt do `site.ts`”, „PDF na FTP”).

Kolumna **Sygnał z projektu** to tylko to, co już stoi w briefie / `DOCS/strony.md`. To nie jest decyzja — decyzję wpisujesz Ty.

## Legenda decyzji

| Wartość | Znaczenie |
| --- | --- |
| `przenieść` | Treść albo fakt idzie na nową lzs.pl (locale, `site.ts`, `public/content/`, hash). |
| `zostawić` | Nie wchodzi na nową stronę. Stary URL może umrzeć albo dostać 404. |
| `zlinkować` | Na nowej stronie jest tylko link zewnętrzny (Program KLUB, WZ, social, PDF na starym hoście). |
| `zarchiwizować` | Nie w menu, ale zachować dostęp (przekierowanie, podstrona archiwum, plik do pobrania). |
| `do ustalenia` | Świadomie odłożone. |

## Pliki w tym katalogu

| Plik | Co opisuje |
| --- | --- |
| [01-szkielet.md](01-szkielet.md) | Belka, menu, social, pasek Pojo, RODO, stopka, wtyczki WP |
| [02-strona-glowna.md](02-strona-glowna.md) | Bloki homepage |
| [03-fakty.md](03-fakty.md) | Nazwa, adres, NIP, telefony, e-maile, social — fakty do `site.ts` |
| [04-aktualnosci.md](04-aktualnosci.md) | Blog WP (~2467 wpisów), kategorie, RSS |
| [05-komunikaty.md](05-komunikaty.md) | `/komunikaty-i-wyniki/` — tabele PDF |
| [06-regulaminy.md](06-regulaminy.md) | `/regulamin-imprez/` — tabele PDF (nie Program KLUB) |
| [07-kalendarz.md](07-kalendarz.md) | Kalendarz 2026 + PDF |
| [08-galerie.md](08-galerie.md) | Albumy 2016–2026 |
| [09-kontakt.md](09-kontakt.md) | Adres KZ i osoby w biurze |
| [10-organizacja.md](10-organizacja.md) | O nas, kim jesteśmy, statut, władze, historia, dokumentacja |
| [11-wojewodzkie-zrzeszenia.md](11-wojewodzkie-zrzeszenia.md) | Hub + 16 WZ (kontakty) |
| [12-sport-i-programy.md](12-sport-i-programy.md) | Sport powszechny/wyczynowy, OSSM, WLKS, igrzyska, turnieje |
| [13-materialy.md](13-materialy.md) | Druki, broszury, wydawnictwa, RODO, ubezpieczenia |
| [14-archiwum.md](14-archiwum.md) | Jubileusze, testy, stare kampanie, zjazd |
| [15-mapa-url.md](15-mapa-url.md) | 80 slugów WP → hash SPA; luka vs `.htaccess` |

## Tabela jednostek treści

Kolumna **Decyzja** jest pusta — do Twoich notatek.

| Jednostka | URL produkcji | Szczegóły | Sygnał z projektu | Decyzja | Uwagi |
| --- | --- | --- | --- | --- | --- |
| Belka: 7 pozycji menu | [lzs.pl](https://lzs.pl/) | [01](01-szkielet.md) | Hashe SPA już istnieją (stuby) |  | Kolejność: Start, Aktualności, Komunikaty, Regulaminy, Kalendarz, Galerie, Kontakt |
| Social X | [x.com/lzs_pl](https://x.com/lzs_pl?s=20) | [01](01-szkielet.md), [03](03-fakty.md) | Wziąć URL z belki, nie zgadywać |  | Ikona w belce, `target="_blank"` |
| Social Facebook (główny) | [facebook.com/KrajoweZrzeszenieLZS](https://www.facebook.com/KrajoweZrzeszenieLZS/?fref=ts) | [01](01-szkielet.md), [03](03-fakty.md) | Profil KZ LZS, nie Programu KLUB |  | Także pływający kafelek i przycisk na home |
| Social Facebook (drugi profil) | [profile.php?id=61586562795208](https://www.facebook.com/profile.php?id=61586562795208) | [01](01-szkielet.md) | — |  | W HTML home; nie w belce |
| Social Instagram | [instagram.com/ludowe_zespoly_sportowe](https://www.instagram.com/ludowe_zespoly_sportowe/) | [01](01-szkielet.md), [03](03-fakty.md) | Z belki |  | |
| Social TikTok | [tiktok.com/@lzs_pl](https://www.tiktok.com/@lzs_pl) | [01](01-szkielet.md), [03](03-fakty.md) | Z belki |  | |
| Pasek dostępności Pojo | wtyczka na każdej stronie | [01](01-szkielet.md), [`pasek-dostepnosci.md`](../pasek-dostepnosci.md) | Nowa strona: własny pasek zielony `#417212`, nie niebieski Pojo |  | Zachowanie z rzadowyprogramklub.pl |
| Baner RODO / ciasteczka | Moove GDPR | [01](01-szkielet.md) | Analityki nie dodawać bez wymagania |  | |
| Stopka (copyright, social, 3 CTA) | `#footer-outer` | [01](01-szkielet.md), [02](02-strona-glowna.md) | Czarna stopka, zieleń brandu |  | CTA: Imprezy Centralne, Wojewódzkie Zrzeszenia, Do Pobrania |
| Hero / slider Nectar | `/` | [02](02-strona-glowna.md) | Nie kopiować czarnego pełnoekranowego hero |  | Odświeżyć układ |
| CTA Organizator | [wnioski.rzadowyprogramklub.pl](https://wnioski.rzadowyprogramklub.pl/) | [02](02-strona-glowna.md) | Link zewnętrzny, nie treść lzs.pl |  | Przycisk zielony `#417212` |
| CTA Program „Klub” 2026 | [rzadowyprogramklub.pl](https://rzadowyprogramklub.pl/) | [02](02-strona-glowna.md) | Link zewnętrzny, nie mieszać z lzs.pl |  | |
| Pas „7 751 objętych dofinansowaniem” | `/` | [02](02-strona-glowna.md) | Jest na home produkcji |  | Liczba zmienna — nie twardo kodować na zawsze |
| Infolinia 667 099 565 (10:00–15:00) | `/` i `site.ts` | [02](02-strona-glowna.md), [03](03-fakty.md) | Już w `site.ts` |  | Ten sam numer co Program KLUB |
| Zaproszenia na zawody (grudzień 2026) | `/` | [02](02-strona-glowna.md), [07](07-kalendarz.md) | Nie twardo kodować kalendarza na zawsze |  | 4 imprezy 10–13.12.2026 |
| Karty najnowszych aktualności | `/` | [02](02-strona-glowna.md), [04](04-aktualnosci.md) | 3–4 karty na home |  | Wpisy WP datowane `/2026/.../` |
| Blok 16 Wojewódzkich Zrzeszeń | `/` + `/wojewodzkie-zrzeszenia/` | [02](02-strona-glowna.md), [11](11-wojewodzkie-zrzeszenia.md) | Partnerzy statutowi, kontakt |  | |
| Przycisk Facebook na home | `/` | [02](02-strona-glowna.md) | Profil KZ |  | Czarny przycisk na WP |
| Przycisk Ubezpieczenie | `/ubezpieczenia-czlonkow-zrzeszenia-lzs-na-2018-rok/` | [02](02-strona-glowna.md), [13](13-materialy.md) | **Nie kopiować** żółtego `#eeee22` bez potwierdzenia klienta |  | Slug 2018, treść 2026 (PZU NNW, InterRisk OC) |
| PDF Standardy ochrony dzieci | [uploads/2024/09/…](https://lzs.pl/wp-content/uploads/2024/09/Standardy-ochrony-dzieci-i-mlodziezy-KZ_LZS.pdf) | [02](02-strona-glowna.md) | — |  | Link z home |
| PDF Regulamin Organizator 2026 | [uploads/2026/03/…](https://lzs.pl/wp-content/uploads/2026/03/Regulamin_Organizator_sportu_w_srodowisku_wiejskim_2026_R.pdf) | [02](02-strona-glowna.md) | Organizator = program zewnętrzny |  | |
| Fakty KZ (adres, NIP, tel., e-Doręczenia) | `/kontakt/` | [03](03-fakty.md), [09](09-kontakt.md) | Uzupełnić `site.ts` z produkcji, nie zgadywać ulicy |  | ul. S. Krzyżanowskiego 46a, 01-220 Warszawa |
| Aktualności (blog) | `/aktualnosci/`, `/index.php/aktualnosci/`, `/category/lzs/` | [04](04-aktualnosci.md) | Osobna pozycja menu; **nie** zaciągać ~2400 wpisów 1:1 |  | 2467 postów; kategoria LZS 2364 |
| Kategoria „Wasza historia” | `/category/wasza-historia/` | [04](04-aktualnosci.md), [14](14-archiwum.md) | — |  | 12 wpisów |
| Kategoria „Zielone Bractwo” | `/category/zielone-bractwo-dla-niepodleglej/` | [04](04-aktualnosci.md), [14](14-archiwum.md) | — |  | 94 wpisy |
| Komunikaty i wyniki | `/komunikaty-i-wyniki/` | [05](05-komunikaty.md) | **Nie spajać** z aktualnościami bez pytania |  | ~457 wierszy PDF; 50 z 2026 |
| Regulaminy imprez | `/regulamin-imprez/` | [06](06-regulaminy.md) | Nie mylić z Regulaminem Programu KLUB |  | ~410 wierszy PDF; 45 z 2026 |
| Kalendarz | `/kalendarz/` | [07](07-kalendarz.md) | Zawody / terminy |  | Głównie PDF `KALENDARZ KZ LZS 2026.pdf` |
| Galerie 2026 | `/galerie-2026/` | [08](08-galerie.md) | Nie mylić z galerią Programu KLUB |  | 18 albumów 2026 |
| Galerie 2016–2025 | `/galerie-2016/` … `/galerie-2025/` | [08](08-galerie.md) | — |  | Archiwum Photo Gallery |
| Kontakt (osoby) | `/kontakt/` | [09](09-kontakt.md) | Adres KZ, infolinia, e-mail |  | Prezes, wiceprezes, dyrektor, sport, turystyka, księgowość, redakcja |
| Hub O nas | `/o-nas/` | [10](10-organizacja.md) | Poza belką główną |  | 5 linków: Kim jesteśmy, Statut, Władze, Dokumentacja, Historia |
| Kim jesteśmy | `/kim-jestesmy/` | [10](10-organizacja.md) | — |  | Tekst statutowy (ok. 200 tys. osób, 16 WZ, 16.03.1946 Czarnowąsy) |
| Statut | `/statut/` | [10](10-organizacja.md) | — |  | PDF „Tekst jednolity” |
| Władze | `/wladze/` | [10](10-organizacja.md) | — |  | Rada Główna i GKR z XX Zjazdu 20.11.2025 |
| Historia | `/historia/` | [10](10-organizacja.md) | — |  | 6 PDF-ów okresów 1946–2021 |
| Dokumentacja KZ | `/dokumentacja-kz-lzs/` | [10](10-organizacja.md) | — |  | Hub: organy, umowy, zakupy |
| Działalność organów | `/dzialalnosc-organow-statutowych/` | [10](10-organizacja.md) | — |  | Protokoły RG 2024 (PDF) |
| Wykaz umów | `/wykaz-umow-zawartych-przez-kz-lzs/` | [10](10-organizacja.md) | — |  | PDF 2024–2025 |
| Zakupy | `/zakupy/` | [10](10-organizacja.md) | — |  | Regulaminy zakupów 2024–2026 |
| 16 Wojewódzkich Zrzeszeń | `/wojewodzkie-zrzeszenia/` + 16 slugów | [11](11-wojewodzkie-zrzeszenia.md) | Partnerzy statutowi |  | Każda podstrona: adres, prezes, statystyki, historia |
| Sport powszechny | `/sport-powszechny/` | [12](12-sport-i-programy.md) | — |  | Lista imprez masowych |
| Sport wyczynowy | `/sport-wyczynowy/` | [12](12-sport-i-programy.md) | — |  | OSSM, WLKS, mistrzostwa |
| Nasza działalność | `/nasza-dzialalnosc/` | [12](12-sport-i-programy.md) | — |  | **Tekst z 2020** — nieaktualny |
| Nasza działalność (skrót) | `/nasza-dzialalnosc-2/` | [12](12-sport-i-programy.md) | — |  | Trzy obszary: powszechny, wyczynowy, turystyka |
| OSSM LZS | `/ossm-lzs/` | [12](12-sport-i-programy.md) | — |  | Wykazy PDF/ZIP 2013–2024; brak 2025/2026 na stronie |
| WLKS | `/wiodace-lks/` | [12](12-sport-i-programy.md) | — |  | Wykazy 2013–2026 + regulamin 2026 |
| Ogólnopolskie Igrzyska LZS | `/ogolnopolskie-igrzyska-lzs/` | [12](12-sport-i-programy.md) | — |  | Długa strona historyczna |
| Piłkarska Kadra Czeka | `/pilkarska-kadra-czeka/` | [12](12-sport-i-programy.md) | — |  | Turnieje chłopców/dziewcząt + Mała PKCzeka |
| Złota Wieża | `/ogolnopolski-masowy-turniej-szachowy-o-zlota-wieze/` | [12](12-sport-i-programy.md) | — |  | Historia turnieju szachowego |
| Imprezy centralne | `/imprezy-centralne/` | [12](12-sport-i-programy.md) | — |  | Hub 5 programów |
| Współzawodnictwo SSM | `/wspolzawodnictwo-dzieci-i-mlodziezy/` | [12](12-sport-i-programy.md) | — |  | Raporty 2011–2022 |
| Uczestnicy igrzysk | `/uczestnicy-igrzysk/` | [12](12-sport-i-programy.md) | — |  | Lista olimpijczyków LZS |
| Wyścig polsko-ukraiński | `/wyscig-kolarski-przyjazni-polsko-ukrainskiej/` | [12](12-sport-i-programy.md) | — |  | |
| Konkursy MSiT | `/konkursy-msit/` | [12](12-sport-i-programy.md) | — |  | Konkurs zakończony 2024 (historia) |
| Plebiscyty sportowe | `/plebiscyty-sportowe-lzs/` | [12](12-sport-i-programy.md), [14](14-archiwum.md) | — |  | Ostatnie on-line 2017–2019 |
| Do pobrania (hub) | `/do-pobrania/` | [13](13-materialy.md) | — |  | Spis działów materiałów |
| Druki i logotypy | `/druki-i-logotypy-do-pobrania/` | [13](13-materialy.md) | — |  | ZIP-y WLKS/OSSM, polisy 2026 |
| Broszury i ulotki | `/broszury-i-ulotki/` | [13](13-materialy.md) | — |  | 2022–2024 |
| Banery | `/banery/` | [13](13-materialy.md) | — |  | 1 stary baner 2016 |
| Wydawnictwa | `/wydawnictwa/` | [13](13-materialy.md) | — |  | Historia „Wiadomości Sportowych” |
| Książki | `/ksiazki/` | [13](13-materialy.md) | — |  | 3 pozycje (HTML bywa 403) |
| Poradniki | `/poradniki/` | [13](13-materialy.md) | — |  | 2012–2014 |
| Wiadomości Sportowe | `/wiadomosci-sportowe/` | [13](13-materialy.md) | — |  | Numery PDF (m.in. 2023–2025) |
| Polityka prywatności | `/polityka-prywatnosci/` | [13](13-materialy.md) | — |  | RODO; administrator = KZ LZS |
| Umowy partnerskie | `/umowy-partnerskie/` | [13](13-materialy.md) | — |  | Porozumienie LZS–OSP–ZMW |
| Ubezpieczenia członków | `/ubezpieczenia-czlonkow-zrzeszenia-lzs-na-2018-rok/` | [13](13-materialy.md) | Nie kopiować żółtego przycisku bez zgody |  | Polisy 2026 + archiwum 2020–2024 |
| Archiwum (hub) | `/archiwum/` | [14](14-archiwum.md) | — |  | Link do Zielonego Bractwa |
| Zielone Bractwo | `/zielone-bractwo-dla-niepodleglej/` | [14](14-archiwum.md) | — |  | Kampania + 94 wpisy |
| 70 lat — plansze | `/70-lat-plansze-i-wystawy/` | [14](14-archiwum.md) | — |  | Wystawa 2016 |
| 75 lat — plansze | `/75-lat-plansze-i-wystawy-lzs/` | [14](14-archiwum.md) | — |  | Wystawa 2021 (HTML bywa 403) |
| 75 lat — Wasza historia | `/strona-glowna/75-lat-…/` | [14](14-archiwum.md) | — |  | Jedyna strona z `parent` ≠ 0 |
| Plebiscyt 2018 / 2019 | dwa slugi plebiscytów | [14](14-archiwum.md) | — |  | Osobne strony, treść też w hubie plebiscytów |
| XX Krajowy Zjazd | `/xx-krajowy-zjazd-delegatow-…/` | [14](14-archiwum.md) | — |  | Materiały PDF zjazdu 20.11.2025 |
| Test głównej | `/test-glownej/` | [14](14-archiwum.md) | Kandydat do zostawienia |  | Chroniona hasłem |
| Strona w przygotowaniu | `/strona-w-przygotowaniu/` | [14](14-archiwum.md) | Kandydat do zostawienia |  | Pusty placeholder (HTML bywa 403) |
| Stub igrzyska 2022 | `/http-www-igrzyskalzs2022-pl/` | [14](14-archiwum.md) | — |  | Prawie pusta; osobna domena `igrzyskakzlzs.pl` |
| Stara strona | [old.lzs.pl](https://old.lzs.pl) | [01](01-szkielet.md) | — |  | Link z produkcji |
| Przekierowania starych URL | `.htaccess` | [15](15-mapa-url.md) | Planowane 301 na hash |  | **Nie pokrywają** `komunikaty-i-wyniki`, `regulamin-imprez`, `galerie-2026` |

## Czego ta mapa świadomie nie zawiera

- Pełnych treści 2467 aktualności
- Bajtów PDF-ów i zdjęć z Photo Gallery
- Kolorów i paska a11y nowej strony — to [`DOCS/kolory.md`](../kolory.md) i [`DOCS/pasek-dostepnosci.md`](../pasek-dostepnosci.md)
- Zmian w `client/` — po Twoich decyzjach, nie w tej turze

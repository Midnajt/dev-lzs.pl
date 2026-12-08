# Strona główna produkcji

URL: [https://lzs.pl/](https://lzs.pl/) (WP page `strona-glowna`, id 336). Stan 8 grudnia 2026.

Zrzut referencyjny: [`DOCS/podglad/lzs-pl-homepage.png`](../podglad/lzs-pl-homepage.png).

Decyzje: [00-decyzje.md](00-decyzje.md).

## Bloki w kolejności czytania

1. **Hero / slider Nectar** — ciemne, pełnej szerokości, kropki po prawej. Brief nowej strony: nie kopiować tego hero.
2. **Pas zielony + zdjęcie** — lewa kolumna zieleń `#417212`, fragment zdjęcia (boisko / siatka).
3. **CTA zielone**
   - Organizator → `https://wnioski.rzadowyprogramklub.pl/`
   - Program „Klub” 2026 → `https://rzadowyprogramklub.pl/`
   - PDF regulaminu Organizatora 2026: `…/Regulamin_Organizator_sportu_w_srodowisku_wiejskim_2026_R.pdf`
4. **Statystyka** — tekst „**7 751** objętych dofinansowaniem” (liczba zmienna; na stronie też „Wyniki naboru wniosków”).
5. **Infolinia** — „czynna w godz. 10.00 – 15.00 tel. **667 099 565**”.
6. **Zaproszenia na zawody** (grudzień 2026, nie kodować na zawsze):
   - Ogólnopolskie Zawody KZ LZS w Warcabach 100-polowych — Sępólno Krajeńskie, 10–13.12.2026
   - Zawody o Puchar KZ LZS w Podnoszeniu Ciężarów im. Mariana Głuszka — Nowy Tomyśl, 11–13.12.2026
   - Mistrzostwa KZ LZS w Kolarstwie Przełajowym — Ełk, 12–13.12.2026
   - Ogólnopolski Turniej KZ LZS w Tenisie Stołowym — Memoriał im. Teresy Paczkowskiej — Bełżyce, 12–13.12.2026
7. **16 Wojewódzkich Zrzeszeń LZS** — „Skontaktuj się z naszymi partnerami statutowymi” → `/wojewodzkie-zrzeszenia/`.
8. **Najnowsze aktualności** (karty z `/2026/…/`, te same co RSS). Na home 8 grudnia m.in.:
   - Halowa Olimpiada Lekkoatletyczna … Spała 2026
   - Programy infrastrukturalne MSiT na 2027 rok
   - XIII Memoriał im. Witka Prociaka i Patryka Żymańczyka w zapasach
   - Celina Janke / Katarzyna Czerniejewska — ME kadetów taekwondo
   - XXXVII Memoriał im. Dąbrowskich — Białystok 2026
   - PSP im. Szarych Szeregów w Dąbrowie — Igrzyska LZS szkół wiejskich, Opolskie
   - Drużynowy Międzynarodowy Memoriał Matusiaka i Ostrowskiego — Ciechanów 2026
   - 98. PZLA Mistrzostwa Polski w Biegach Przełajowych
9. **Przyciski pomocnicze**
   - Facebook (czarny) → profil KZ
   - Ubezpieczenie (czarny z **żółtym** tekstem `#eeee22`) → `/ubezpieczenia-czlonkow-zrzeszenia-lzs-na-2018-rok/`
10. **Trzy CTA stopkowe** — Imprezy Centralne / Wojewódzkie Zrzeszenia / Do Pobrania.
11. **PDF Standardy ochrony dzieci i młodzieży** — `…/2024/09/Standardy-ochrony-dzieci-i-mlodziezy-KZ_LZS.pdf`.

## Co to znaczy dla nowej SPA

Home w repo (`HomePage.tsx`) jest minimalny. Ta lista to **kandydaci na sekcje**, nie gotowy layout. Program KLUB i Organizator zostają linkami zewnętrznymi — nie wciągać naboru AMODIT na lzs.pl.

## Czego nie przenosić automatycznie

- Czarnego slidera i zatłoczenia Visual Composera
- Żółtego przycisku Ubezpieczenie
- Pełnych treści kart aktualności (tylko lead + link do działu)
- Liczby 7 751 jako stałej

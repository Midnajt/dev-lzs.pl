# Grafiki w client/assets

Import w kodzie: `import x from "../../assets/plik.png?url"`.
Favicony leżą w `client/public/` (stały URL, `%BASE_URL%` w `index.html`).

| Plik | Skąd | Gdzie użyty |
| --- | --- | --- |
| `logo-lzs.png` | `logos/logo-lzs.png` | Belka i strona główna (`assets.logo`) |
| `logo-min.png` | `logos/logo-min.png` | Wersja do bundla, jeszcze niepodpięta |
| `addpattern-logo.png` | `rzadowyprogramklub.pl/client/assets/addpattern-logo.png` | Pasek autorstwa w stopce (`assets.addPatternLogo`) |
| `program-klub.png` | `rzadowyprogramklub.pl/client/assets/program-logo.png` | Belka obok logo LZS (`assets.programKlub` → rzadowyprogramklub.pl) oraz pasek partnerów (`partnerLogos.programKlub`) |

Favicony (`favicon.ico`, `favicon-32.png`, `icon-192.png`, `apple-touch-icon.png`) są kopiami z `logos/`. Źródłem znaku do favicon jest `logos/logo-lzs-min.png`.

`client/public/assets/images/og-image.jpg` (1200×630) — kadr Spała 2021 + logo LZS; regeneracja: `node scripts/make-og-image.mjs`. Meta w `index.html` i `DocumentMeta` wskazują absolutny URL `/assets/images/og-image.jpg` względem `VITE_SITE_URL`.

## Ze starego lzs.pl (`client/assets/legacy/`)

Pobrane 8.12.2026. Partnerzy są w stopce (`partnerLogos`). `spala-2021-lekka.jpg` jest zdjęciem kafla „Poznaj LZS”. Pozostałe kadry slajdera Spały i banery nie są podpięte. Baner 80-lecia nie wchodzi na stronę.

## Galeria slajdera (`client/assets/gallery/`)

Kopie z `dev-rzadaworypgramklub.pl` (`client/assets/gallery/`, 12.12.2026). Służą jako `heroSlides` na stronie głównej.

| Plik | Kadr |
| --- | --- |
| `pilka-nozna.jpg` | 1200×800, piłka nożna |
| `futsal.jpg` | 1200×800, futsal |
| `koszykowka.jpg` | 960×1200, koszykówka |
| `boks.jpg` | 1200×784, boks |
| `taekwondo.jpg` | 1200×900, taekwondo |
| `tenis.jpg` | 800×1200, tenis |
| `bmx.jpg` | 1200×800, BMX |
| `narciarstwo.jpg` | 900×1200, narciarstwo |
| `zeglarstwo.jpg` | 1200×900, żeglarstwo |
| `akrobatyka.jpg` | 800×1200, akrobatyka |

### Slajder (`legacy/slider/`)

Tła slajdera `nectar-slider-instance-2` (Spała 2021). `video-texture` na stronie nie ma własnego pliku.

| Plik | Źródło |
| --- | --- |
| `spala-2021-lekka.jpg` | `https://lzs.pl/wp-content/uploads/2021/08/Zdjecie_nr_2_lekka_Slajd_Spala_2021.jpg` |
| `spala-2021-zapasy.jpg` | `https://lzs.pl/wp-content/uploads/2021/08/Zdjecie_nr_3_ZAPASY_Slajd_Spala_2021.jpg` |
| `spala-2021-ciezary.jpg` | `https://lzs.pl/wp-content/uploads/2021/08/Zdjecie_nr_4_CIEZARY_Slajd_Spala_2021.jpg` |
| `spala-2021-siatkowka.jpg` | `https://lzs.pl/wp-content/uploads/2021/08/Zdjecie_nr_5_SIAT_PLAZ_Slajd_Spala_2021.jpg` |
| `spala-2021-inne.jpg` | `https://lzs.pl/wp-content/uploads/2021/08/Zdjecie_nr_6_INNE_Slajd_Spala_2021.jpg` |

### Banery (`legacy/banners/`)

Nad paskiem partnerów. Znak MSiT nie wchodzi do `logos/`.

| Plik | Źródło | Co to |
| --- | --- | --- |
| `lzs-organizator-msit-80.svg` | `https://lzs.pl/wp-content/uploads/2026/04/LZS_Organizator_Sportu_MSiT_1-80LAT-2-wektor-1.svg` | LZS organizator sportu, 80 lat |
| `keeza-z-napisem-lzs.jpg` | `https://lzs.pl/wp-content/uploads/2024/09/Keeza_logo_z_napisem_LZS.jpg` | Keeza z napisem LZS |
| `net-lzs.png` | `https://lzs.pl/wp-content/uploads/2020/12/Net_Ludowe_Zespoly_Sportowe_net-70proc.png` | Net Ludowe Zespoły Sportowe |

### Partnerzy (`legacy/partners/`)

Pasek w `h2.section-title`. Tam, gdzie WordPress miał oryginał bez przyrostka `-szerokośćxwysokość`, zapisany jest ten oryginał.

| Plik | Źródło | Kto |
| --- | --- | --- |
| `sport-gov.png` | `https://lzs.pl/wp-content/uploads/2023/01/05_znak_uproszczony_kolor_biale_tlo_203px.png` | gov.pl/sport |
| `osrodek-lzs.png` | `https://lzs.pl/wp-content/uploads/2026/06/logo_LZS_CMYK_szaro-niebieskie_osrodek-01-kadr.png` | Ośrodek LZS |
| `pzk.png` | `https://lzs.pl/wp-content/uploads/2017/04/logo_pzk_pcartner-1-1.png` | PZK |
| `pzla.png` | `https://lzs.pl/wp-content/uploads/2017/04/logo_PZLA_partner-50x50-2.png` | PZLA |
| `pzz.png` | `https://lzs.pl/wp-content/uploads/2017/04/logo-PZZ_partner-50x50-2.png` | PZZ |
| `v4sport.png` | `https://lzs.pl/wp-content/uploads/2017/04/1-LogoV4sport_partner.png` | V4Sport |
| `pzn.png` | `https://lzs.pl/wp-content/uploads/2017/04/pobrane-1.png` | PZN |
| `pzkol.png` | `https://lzs.pl/wp-content/uploads/2017/04/pzkol_partner-1.png` | PZKol |
| `pzpc.png` | `https://lzs.pl/wp-content/uploads/2017/04/pzpc_partner.png` | PZPC |
| `pzts.jpg` | `https://lzs.pl/wp-content/uploads/2017/04/pzts-800x445.jpg` | PZTS |
| `zos.jpg` | `https://lzs.pl/wp-content/uploads/2017/04/3-znak_zosp.jpg` | ZOS |
| `zmw.png` | `https://lzs.pl/wp-content/uploads/2017/04/zmw-1.png` | ZMW |
| `keeza-dolne.jpg` | `https://lzs.pl/wp-content/uploads/2024/09/Keeza_logo_dolne.jpg` | Keeza (mniejszy znak z paska) |
| `pzl.png` | `https://lzs.pl/wp-content/uploads/2017/04/2-main_26_logo_PZL_partner-1.png` | PZL |
| `dsj.png` | `https://lzs.pl/wp-content/uploads/2022/10/Logo_der_Deutschen_Sportjugend.png` | Deutsche Sportjugend |
| `pnwm.png` | `https://lzs.pl/wp-content/uploads/2022/10/1328x560.png` | PNWM |
| `instytut-witosa.png` | `https://lzs.pl/wp-content/uploads/2026/09/Instytut-Witosa_Logotyp_RGB_Czerwony.png` | Instytut Witosa |
| `krus.jpg` | `https://lzs.pl/wp-content/uploads/2026/10/Logo_KRUS.jpg` | KRUS |

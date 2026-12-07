# Grafiki w client/assets

Import w kodzie: `import x from "../../assets/plik.png?url"`.
Favicony leżą w `client/public/` (stały URL, `%BASE_URL%` w `index.html`).

| Plik | Skąd | Gdzie użyty |
| --- | --- | --- |
| `logo-lzs.png` | `logos/logo-lzs.png` | Belka i strona główna (`assets.logo`) |
| `logo-min.png` | `logos/logo-min.png` | Wersja do bundla, jeszcze niepodpięta |
| `addpattern-logo.png` | `rzadowyprogramklub.pl/client/assets/addpattern-logo.png` | Pasek autorstwa w stopce (`assets.addPatternLogo`) |

Favicony (`favicon.ico`, `favicon-32.png`, `icon-192.png`, `apple-touch-icon.png`) są kopiami z `logos/`. Źródłem znaku do favicon jest `logos/logo-lzs-min.png`.

`og-image.jpg` nie jest jeszcze w repozytorium. Meta w `index.html` wskazuje `https://lzs.pl/assets/images/og-image.jpg`.

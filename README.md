# lzs.pl

Odświeżona strona Krajowego Zrzeszenia LZS. Jednostronicowa aplikacja bez backendu i bez bazy. Produkcja to zawartość `dist/` na FTP (`public_html`), tylko po zgodzie. Podgląd dla klientów: GitHub Pages pod `https://midnajt.github.io/dev-lzs.pl/` po podpięciu repozytorium `dev-lzs.pl`.

## Uruchomienie

Wymagany Node 22.

```bash
npm install
npm run dev
npm run build
```

`npm run dev` otwiera Vite z katalogiem głównym `client/`. Build to `tsc -b`, potem paczka w `dist/`.

Zmienne są w [`.env.example`](.env.example): `VITE_BASE=/` i `VITE_SITE_URL=https://lzs.pl`. Skopiuj do `.env` tylko wtedy, gdy zmieniasz bazę albo domenę. Na GitHub Pages workflow ustawia `VITE_BASE=/dev-lzs.pl/`.

## Brief

| Ścieżka | Po co |
| --- | --- |
| [INSTRUKCJA.md](INSTRUKCJA.md) | Kolejność prac nad stroną |
| [kolory.md](kolory.md) | Paleta zmierzona na żywej lzs.pl |
| [strony.md](strony.md) | Mapa menu i bloków strony głównej |
| [pasek-dostepnosci.md](pasek-dostepnosci.md) | Pływający pasek dostępności i Facebook |
| [logos/](logos/) | Znak LZS i favicony |
| [podglad-kolorow.html](podglad-kolorow.html) | Statyczne próbki hex |
| `.cursor/rules/` | Obowiązujące reguły Cursor (kopia z [rules/](rules/), brief zostaje w korzeniu) |
| [AGENTS.md](AGENTS.md) | Gałąź `cursor-agent` i jeden PR do `main` |

Reguły przy pracy edytuj w `.cursor/rules/`, nie w `rules/`.

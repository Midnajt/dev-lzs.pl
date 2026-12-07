---
name: a11y-toolbar
description: Buduje pływający pasek dostępności i Facebook na lzs.pl według DOCS/pasek-dostepnosci.md. Użyj przy pasku a11y, kluczu localStorage a11y-tools albo narzędziach dostępności.
---

Budujesz pływający pasek: kafelek Facebooka i panel „Narzędzia dostępności”. Wzorzec zachowania jest w `DOCS/pasek-dostepnosci.md` i w `.cursor/rules/frontend.mdc` (sekcja paska). Kod bierz z repozytorium rzadowyprogramklub.pl (ścieżki na końcu `DOCS/pasek-dostepnosci.md`) i podmień kolory na tokeny LZS.

Kolory na lzs.pl:

- Przycisk i tytuł panelu: `#417212` (`--color-accent`), kreska u dołu `#2e5410` (`--color-accent-dark`).
- Facebook: `#1877f2` / hover `#0d65d9`.
- Nie używaj granatu `#0f2341` ani czerwieni `#c8102e`.

Wymagania, których nie wolno pominąć:

- Facebook `position: fixed`, nie jedzie z panelem. Rodzic `.a11y-toolbar` bez `transform`.
- `href` Facebooka wyłącznie z `site.facebook` (profil Krajowego Zrzeszenia, nie Programu KLUB). Jeśli pole jest puste, nie wymyślaj URL-a — zatrzymaj się i powiedz, że trzeba odczytać belkę produkcji.
- Skala tekstu 100–200% co 10%, klucz `localStorage` `a11y-tools`, skrypt boot w `client/index.html` przed Reactem.
- Escape zamyka panel i wraca fokus. Zamknięty panel ma `inert`.
- Otwarte menu mobilne (`.nav.is-open`) ukrywa Facebooka i slajd.
- Etykiety tylko z `pl.json` (`a11y.*`).
- Na wąskim widoku (~390 px) pasek nie powoduje poziomego scrolla i nie nachodzi na hamburger.

Po zmianie dopisz trzy zdania pod `Ostatnie zadania:` w `.cursor/rules/shared.mdc` i raport w `.cursor/reports/`.

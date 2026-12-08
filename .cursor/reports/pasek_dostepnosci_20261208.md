# Pasek dostępności i stos social — 2026-12-08

Etap 4 jest w kodzie: pływający pasek z ośmioma narzędziami (wzorzec Programu KLUB, kolory LZS) oraz pionowy stos Facebook, X, Instagram i TikTok. Przycisk dostępności jedzie z panelem; kafelki social są `position: fixed` i zostają przy prawej krawędzi, bo `.a11y-toolbar` nie ma `transform`.

Pozycje liczone od góry: start 140 px, kafelek 52 px, odstęp 8 px, krok 60 px. Na desktopie (≥768 px) Facebook 140, X 200, Instagram 260, TikTok 320, slajd 380 (140 + 4×60). Panel ma `max-height: calc(100svh - 396px)`, bo 396 = 380 + 16. Na telefonie slajd wraca na 140 px, pod nim jest kafelek „rozwiń media” (200 px), a cztery ikony są schowane (`visibility`, `pointer-events`, `inert`). Po rozwinięciu stoją pod tym kafelkiem: 260, 320, 380, 440. Escape zamyka najpierw panel, a gdy panel jest zamknięty — zwija social. Otwarte `.nav.is-open` chowa cały stos.

URL-e social są z `site.ts`, bez zmian. Boot `a11y-tools` był już w `client/index.html`. `npm run lint` na całym repo kończy się błędem w `DocumentCenter.tsx` i `MotionGrid.tsx` (nie w plikach paska). ESLint plików paska i `tsc -b` przechodzą. FTP bez zmian.

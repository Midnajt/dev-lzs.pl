# Instrukcje dla agentów (Cursor)

## Gałąź Git

Wszystkie zmiany kodu wprowadzane przez Cursor Cloud Agent trzymaj na **jednej gałęzi**:

- **`cursor-agent`** (baza: `main`)

Zasady:

1. Przed pierwszym commitem w sesji: `git fetch origin main`, potem `git checkout cursor-agent` albo `git checkout -b cursor-agent origin/main`, jeśli gałąź jeszcze nie istnieje lokalnie.
2. **Nie zakładaj** nowych gałęzi w stylu `cursor/opis-zadania-…` — kolejne zlecenia = kolejne commity na `cursor-agent`.
3. Po pushu: **jeden** otwarty pull request z `cursor-agent` → `main` (aktualizuj ten sam PR, nie otwieraj nowego na każde zadanie), o ile użytkownik nie poprosi inaczej.
4. Pytania bez zmian w repo — bez commita.

Wyłącznie pytania lub wyjaśnienia bez edycji plików — bez commita i bez przełączania gałęzi.

Repozytorium na starcie podaje użytkownik (plan: publiczne `dev-lzs.pl`, konto `Midnajt`). Nie commituj, dopóki nie ma `origin` albo wyraźnej prośby.

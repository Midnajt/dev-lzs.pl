# Środowisko Cloud Agent — raport (7.12.2026)

W `rzadowyprogramklub.pl` plik `.cursor/environment.json` zawiera wyłącznie `"install": "npm ci"`. Panel Cursor dla tamtego projektu jest ustawiony na ten plik (config as code), nie na „start from scratch”.

Do lzs.pl doszedł taki sam plik. Na screenie ustawienie jest właściwe: repozytorium `dev-lzs.pl`, ścieżka `.cursor/environment.json`. Cursor czyta plik z gałęzi domyślnej na GitHubie, więc najpierw push na `main`, potem Save. FTP nietknięty.

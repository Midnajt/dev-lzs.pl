# Brand-guard — fakty hero (8.12.2026)

Diff względem `origin/main` na `cursor/hero-facts-faaf`. Hexy, paleta, `publicUrl`, HashLink, 404, `color-scheme: only light`, brak FTP/Express/analityki/POST — bez zastrzeżeń.

Naruszenia (liczby w locale) poprawione: `meta.homeDesc` i `home.lead` interpolują `site.ts` (`foundedYear`, `firstClubRegisteredOn`, `voivodeshipCount`, `membersApproxThousands`, `olympiansMin`). Opisy w `index.html` zostają statycznym SEO; `DocumentMeta` nadpisuje je w runtime. Glass: kicker i `.home-facts__value` używają `--glass-link`, nie hexu w komponencie.

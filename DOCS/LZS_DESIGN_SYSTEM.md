# LZS Motion Grid — specyfikacja projektu

> Dokument wdrożeniowy dla Cursor. Wersja 1.0. Koncepcja nowej strony lzs.pl. Słowa MUST / SHOULD oznaczają odpowiednio wymaganie i rekomendację.

## 1. Cel i zasady

Zbuduj nowoczesny, responsywny portal Krajowego Zrzeszenia Ludowe Zespoły Sportowe, zachowując istniejące treści, ich hierarchię i dostępność. Charakter: sportowy, redakcyjny, dynamiczny, ale profesjonalny. Wyróżnik: asymetryczna siatka Bento Grid, której moduły nadjeżdżają z różnych kierunków, zatrzymują się i pozostają nieruchome aż do zmiany sekcji. Nie twórz klasycznego pełnoekranowego slidera ani stale poruszających się dekoracji.

**Założenia:** paleta i typografia są propozycją, nie oficjalnym brandbookiem. Treści i terminy w prototypie nie są zweryfikowanym katalogiem aktualności. Przed migracją wykonaj inwentaryzację faktycznych adresów URL, menu, kategorii, dokumentów i metadanych. Zachowaj oryginalne logo LZS; nie zastępuj go napisem z makiety.

## 2. Instrukcja dla Cursor

1. Najpierw zbadaj istniejące repozytorium, wersje zależności, CMS i routing. Nie przebudowuj działającego stosu bez uzasadnienia.
2. Wprowadź tokeny, layout i komponenty bazowe, następnie animowany grid z danymi demonstracyjnymi.
3. Podłącz rzeczywiste dane, routing i podstrony. Każda sekcja ma własny adres URL i działa po odświeżeniu oraz przycisku Wstecz.
4. Zadbaj o SSR/SEO, dostępność, responsywność i testy. Nie uzależniaj dostępu do treści od animacji.
5. Nie dodawaj fikcyjnych komunikatów, statystyk, wydarzeń ani kontaktów do wersji produkcyjnej.

## 3. Design tokens

| Token | HEX | Zastosowanie |
|---|---|---|
| forest | `#102C23` | hero, tekst na jasnych tłach, menu aktywne |
| forest-tile | `#153B2C` | ciemny kafel w animacji referencyjnej |
| green | `#008B45` | identyfikacja, akcenty, kafle |
| green-tile | `#008747` | zielony kafel referencyjny |
| lime | `#C5F34D` | programy, CTA, wyróżnienia |
| sage | `#94B7A0` | kafel pomocniczy, tło dekoracyjne |
| pale | `#DCE7DC` | dokumenty, sekcje pomocnicze |
| canvas | `#F3F5F1` | tło strony |
| motion-canvas | `#E8EEE8` | tło demonstracji animacji |
| surface | `#FFFFFF` | karty treści |
| graphite | `#171A18` | tekst główny |
| muted | `#52655A` | metadane |
| border | `#DCE5D8` | subtelne separatory |
| dark | `#20332A` | komunikaty, stopka |

```css
:root {
  --forest: #102c23; --forest-tile: #153b2c;
  --green: #008b45; --green-tile: #008747;
  --lime: #c5f34d; --sage: #94b7a0; --pale: #dce7dc;
  --canvas: #f3f5f1; --motion-canvas: #e8eee8;
  --surface: #fff; --graphite: #171a18; --muted: #52655a;
  --border: #dce5d8; --dark: #20332a;
  --radius-card: 16px; --radius-control: 8px;
  --gap: clamp(12px, 1.5vw, 24px);
  --page-padding: clamp(16px, 4vw, 64px);
  --page-max: 1440px;
  --motion-ease: cubic-bezier(.16, 1, .3, 1);
}
```

Na lime i sage używaj tekstu forest. Na forest i dark używaj bieli. Zielony `#008B45` traktuj przede wszystkim jako akcent; dla małego białego tekstu wybierz ciemniejszy wariant np. `#006D36` i sprawdź kontrast. Kontrast tekstu zwykłego minimum 4.5:1, dużego 3:1. Nie przekazuj statusów wyłącznie kolorem. Focus: wyraźny obrys 3 px z offsetem 3 px, dostosowany do tła.

### Typografia

- Nagłówki: Manrope 700–800; opcjonalnie Barlow Condensed dla sportowych nagłówków redakcyjnych.
- Tekst: Inter 400–600, fallback system-ui. Polskie znaki obowiązkowe.
- H1: clamp(32px, 5vw, 64px), line-height 1.05, tracking -0.035em.
- H2: clamp(24px, 3vw, 36px), line-height 1.15.
- Nagłówek karty: 20–28 px, line-height 1.2.
- Body: 16–18 px, line-height 1.6; meta: 13–14 px.
- Jednostka odstępów: 4 px; skala 4/8/12/16/24/32/48/64.
- Fotografie autentyczne, z zachowaniem praw do publikacji, naturalne kadry sportowe; gradient na zdjęciach tylko dla czytelności tekstu.

## 4. Layout i struktura

Stały wizualnie nagłówek (nie musi być sticky), logo, nawigacja, wyszukiwarka; poniżej tytuł sekcji, animowany obszar treści i stopka. Animować tylko obszar treści. Na desktopie 4 kolumny logiczne; tablet 2; telefon 2 lub 1 przy wąskim ekranie. Nie stosować CSS dense, jeśli zmienia kolejność wizualną względem DOM i klawiatury.

### Referencyjny grid ze zrzutu

```text
┌─────────────────────┬─────────────────────┐
│                     │ B: lime             │
│ A: forest           ├──────────┬──────────┤
│                     │ C: green │ D: sage  │
├──────────┬──────────┴──────────┼──────────┤
│ E: green │ F: sage             │ G: lime  │
└──────────┴─────────────────────┴──────────┘
```

A: 2 kolumny × 2 rzędy; B: 2 × 1; C/D/E/G: 1 × 1; F: 2 × 1. To wzorzec kompozycji i animacji, nie wymóg ograniczenia strony do siedmiu kart.

| Kafel | Proponowana treść |
|---|---|
| A | Główna historia / zdjęcie sportowe / Poznaj LZS |
| B | Program Klub |
| C | Kalendarz |
| D | Komunikaty |
| E | Zrzeszenia wojewódzkie |
| F | Aktualności / wyróżniony artykuł |
| G | Regulaminy i dokumenty |

Pod siatką: kolejne aktualności, galerie, programy, partnerzy, kontakt. Kafel nawigacyjny jest linkiem, a nie divem z onClick. Karta artykułu ma jeden główny link, bez zagnieżdżonych przycisków.

```css
.page { max-width: var(--page-max); margin-inline: auto; padding-inline: var(--page-padding); }
.bento { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:var(--gap); grid-auto-rows:minmax(160px,auto); }
.tile { min-width:0; border-radius:var(--radius-card); overflow:hidden; padding:clamp(16px,2vw,28px); }
.tile--hero { grid-column:span 2; grid-row:span 2; }
.tile--wide { grid-column:span 2; }
@media (max-width: 900px) { .bento { grid-template-columns:repeat(2,minmax(0,1fr)); } .tile--hero { grid-row:span 1; min-height:280px; } }
@media (max-width: 360px) { .bento { grid-template-columns:minmax(0,1fr); } .tile--hero,.tile--wide { grid-column:span 1; } }
```

Nie narzucaj stałej wysokości tekstowym kartom; długie tytuły i powiększenie tekstu nie mogą ucinać istotnych informacji.

## 5. Motion design — wymagania priorytetowe

### 5.1. Zachowanie

- Pierwsze wejście: kafle lecą z różnych stron do swoich finalnych miejsc, jednocześnie zwiększając skalę i opacity.
- Kafle kończą w `translate(0,0) scale(1)`, opacity 1. Brak zapętlonego ruchu.
- Kolejność: od głównego kafla do pozostałych według porządku czytania, bez losowości przy kolejnych renderach.
- Zmiana sekcji: stare kafle szybko znikają, nowa siatka wjeżdża od nowa. Nagłówek i stopka nie są remountowane z każdym kliknięciem.
- Zmiana filtra/paginacja: krótsza animacja lub subtelne layout transitions; nie odtwarzaj całej strony przy każdym znaku wyszukiwarki.
- Otwarcie artykułu: szybki fade lub shared-element transition, opcjonalne. Priorytetem jest poprawny routing.
- Hover: tylko delikatny ruch wnętrza karty, np. zdjęcie scale(1.035). Bez przesuwania sąsiednich kafli.

### 5.2. Parametry dokładnie odpowiadające demonstracji

| Parametr | Wartość referencyjna |
|---|---|
| Wejście pojedynczego kafla | 800 ms |
| Stagger | 90 ms × indeks |
| Easing | cubic-bezier(.16, 1, .3, 1) |
| Skala początkowa | 0.65 |
| Skala końcowa | 1 |
| Opacity | 0 → 1 |
| Wyjście | 180 ms, ease-in |
| Wyjście transform | translateY(-15px) scale(.96) |
| Cała sekwencja siedmiu kafli | 1340 ms od startu wejścia |

| Kafel | X | Y | Opóźnienie |
|---|---:|---:|---:|
| A | -130px | -80px | 0ms |
| B | 100px | -100px | 90ms |
| C | 120px | 20px | 180ms |
| D | 140px | -20px | 270ms |
| E | -100px | 80px | 360ms |
| F | 0px | 120px | 450ms |
| G | 100px | 120px | 540ms |

Wariant produkcyjny (rekomendowany dla częstych przejść): 550–650 ms, stagger 45–65 ms, scale .88–.94, krótsze przesunięcia 40–90 px. Pierwsze wejście może zachować pełny efekt referencyjny. Przy większej liczbie kart ogranicz stagger do maks. 540 ms; animuj tylko pierwszą widoczną grupę. Na telefonach ogranicz przesunięcia do 24–48 px, stagger do 35–50 ms, skalę do .92. Nie blokuj interakcji na czas całej animacji.

### 5.3. Implementacja CSS — wierne odwzorowanie

```css
.motion-viewport { overflow:clip; }
@keyframes tile-arrive {
  from { opacity:0; transform:translate(var(--dx,0px),var(--dy,40px)) scale(.65); }
  to { opacity:1; transform:translate(0,0) scale(1); }
}
@keyframes tile-exit {
  to { opacity:0; transform:translateY(-15px) scale(.96); }
}
/* Dodaj klasę tylko w momencie świadomego uruchomienia animacji. */
.is-entering .tile {
  animation:tile-arrive 800ms var(--motion-ease) both;
  animation-delay:var(--delay,0ms);
}
.is-leaving .tile { animation:tile-exit 180ms ease-in both; }
.tile:focus-within { animation:none; opacity:1; transform:none; }
@media(prefers-reduced-motion:reduce) {
  .is-entering .tile,.is-leaving .tile { animation:none; opacity:1; transform:none; }
}
```

Nie ukrywaj treści bazowym CSS przed uruchomieniem JS. Klasy animacji usuwaj po zakończeniu. Zabezpiecz obrysy focus przed ucięciem przez overflow; w razie potrzeby zastosuj dodatkowy padding lub inset outline. CSS i Motion to alternatywne silniki — nie nakładaj obu animacji transform na ten sam element.

### 5.4. React / Motion — wariant wdrożeniowy

Jeśli repozytorium używa React, rozważ `motion` (import `motion/react`). Poniższy komponent jest wzorcem integracji, nie pełną aplikacją. Dopasuj do zainstalowanej wersji i routera. `sectionKey` ma zmieniać się tylko po zmianie głównej sekcji, a identyfikatory kart muszą być trwałe.

```tsx
'use client';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

const vectors = [[-130,-80],[100,-100],[120,20],[140,-20],[-100,80],[0,120],[100,120]] as const;
const ease = [0.16,1,0.3,1] as const;

type Tile = { id: string; className?: string; content: ReactNode };
export function MotionGrid({ sectionKey, tiles, compact = false, firstVisit = false }: {
  sectionKey: string; tiles: Tile[]; compact?: boolean; firstVisit?: boolean;
}) {
  const reduced = useReducedMotion();
  const full = firstVisit && !compact;
  return (
    <div className="motion-viewport">
      <AnimatePresence mode="wait" initial={!reduced}>
        <motion.div key={sectionKey} className="bento"
          initial={false} animate={{ opacity:1 }}
          exit={{ opacity:0, y:reduced ? 0 : -15, scale:reduced ? 1 : .96,
            transition:{duration:reduced ? 0 : .18, ease:'easeIn'} }}>
          {tiles.map((tile,i) => {
            const [x,y] = vectors[i % vectors.length];
            const factor = compact ? .3 : full ? 1 : .55;
            return <motion.div key={tile.id} className={`tile ${tile.className ?? ''}`}
              initial={reduced ? false : {opacity:0,x:x*factor,y:y*factor,scale:full ? .65 : .92}}
              animate={{opacity:1,x:0,y:0,scale:1}}
              transition={{duration:reduced ? 0 : full ? .8 : .6,
                delay:reduced ? 0 : Math.min(i*(compact ? .04 : full ? .09 : .06),.54),ease}}
              >{tile.content}</motion.div>;
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
```

Integracja routera: utrzymaj komponent przejścia w trwałym layoucie, a nie w usuwanej stronie. W Next.js App Router zweryfikuj zachowanie wychodzących children; sam `AnimatePresence` nie gwarantuje zachowania starego drzewa przy zmianie trasy. W razie potrzeby użyj kontrolowanego snapshotu treści lub View Transition API z fallbackiem, bez prywatnych API routera. Nie duplikuj aktywnych linków w starym i nowym widoku. W przypadku SSR preferuj widoczną treść HTML oraz animacje aktywowane po hydratacji; powyższy przykład wymaga dostosowania, aby pierwsze wejście nie ukrywało treści przy wyłączonym JS. Przy szybkich kliknięciach ostatnia żądana trasa wygrywa, nie kolejkuj animacji.

### 5.5. Dostępność i wydajność animacji

- `prefers-reduced-motion`: natychmiastowa wymiana bez przesunięć i skali; opcjonalny dodatkowy przełącznik użytkownika.
- Nie animuj width, height, top, left podczas wejścia; użyj transform i opacity. Nie stosuj globalnego `will-change`.
- Finalny layout musi być obliczony przed animacją, bez CLS. Rezerwuj proporcje zdjęć.
- Nie odtwarzaj efektu po re-renderze, zmianie rozmiaru okna, hover ani aktualizacji zegara.
- Focus po nawigacji przenieś logicznie na nagłówek nowej strony, nie na losowy kafel. Nie przechwytuj focus przy pierwszym załadowaniu.
- Wyjściowa siatka nie może przyjmować focus po rozpoczęciu wymiany. Zadbaj o stan ładowania i `aria-busy` tylko gdy dane rzeczywiście są pobierane.
- Obsługuj błędy sieci i anulowanie przestarzałych żądań. Animacja nie zastępuje wskaźnika ładowania.

## 6. Podstrony i komponenty

| Sekcja | Układ | Funkcje |
|---|---|---|
| Start | Bento, sekcje redakcyjne | szybkie linki i najważniejsze wiadomości |
| Aktualności | hero + siatka artykułów | kategorie, wyszukiwanie, paginacja |
| Artykuł | czytelna kolumna 680–800 px | data, autor jeśli dostępny, zdjęcia, załączniki |
| Komunikaty | lista kart | daty, kategorie, priorytet, pliki |
| Regulaminy | centrum dokumentów | filtry, format i rozmiar pliku jeśli znany |
| Kalendarz | karty dat + lista | dyscyplina, miejsce, termin, dokumenty |
| Programy | duże karty | opisy, zasady, aktualności programowe |
| Galerie | siatka zdjęć | albumy, dostępny lightbox, Esc, klawiatura |
| Regiony | lista województw | kontakty i odnośniki |
| O nas | sekcje redakcyjne | historia, struktura, dokumenty |
| Kontakt | czytelna lista danych | wyłącznie zweryfikowane dane kontaktowe |

Komponenty: Header, Navigation, MobileMenu, Search, SectionHeading, MotionGrid, BentoTile, ArticleCard, EventCard, DocumentCard, ProgramCard, GalleryCard, Breadcrumbs, Pagination, Footer, EmptyState, ErrorState, Skeleton. Karty muszą obsługiwać brak zdjęcia bez sztucznego placeholdera z fikcyjną treścią. Ikony spójne, np. Lucide, dekoracyjne aria-hidden.

## 7. Technologia i architektura

Preferowany stos dla nowego projektu: Next.js + TypeScript + CSS Grid + Motion, opcjonalnie Tailwind CSS. Jeśli istniejący projekt używa innego stosu, zachowaj go i zastosuj równoważne mechanizmy. WordPress jako headless CMS tylko po potwierdzeniu istniejącego CMS i możliwości migracji. Przykładowa struktura:

```text
src/
  app/                 # routing i layout (jeśli Next.js)
  components/
    layout/
    bento/
    motion/
    content/
  lib/                 # źródło danych, SEO, mapowanie CMS
  styles/
    tokens.css
    globals.css
    motion.css
  types/
  tests/
```

Dane oddziel od prezentacji. Minimalne typy: Article (id, slug, title, excerpt, body, date, image, categories), Event (id, title, startDate, endDate, location, discipline, attachments), Document (id, title, url, category, publishedAt, mimeType, size), Tile (id, kind, href, span, tone, content). Pola opcjonalne oznacz jawnie; sanitizuj HTML CMS i waliduj adresy linków.

## 8. Migracja, SEO, bezpieczeństwo

- Spisz wszystkie stare adresy, archiwum aktualności, pliki, galerie, taksonomie i linki wewnętrzne. Nie kasuj historii.
- Zachowaj istniejące URL, gdzie możliwe; w pozostałych przypadkach przekierowania 301 jeden do jednego, bez łańcuchów.
- Title, description, canonical, sitemap.xml, robots.txt, Open Graph, prawidłowe H1, semantyczne HTML, schema.org tylko zgodnie z faktyczną treścią.
- Zachowaj daty publikacji i źródłowe załączniki, sprawdź linki PDF i archiwum.
- Nie wpisuj sekretów do repozytorium; waliduj dane formularzy i stosuj ograniczenie spamu.
- Wymogi dostępności: cel WCAG 2.2 AA, audyt klawiaturą i czytnikiem; formalne obowiązki prawne organizacji do odrębnej weryfikacji.
- Obrazy responsywne, WebP/AVIF, lazy loading poniżej pierwszego ekranu, bez lazy loading głównego obrazu LCP. Fonty z ograniczoną liczbą wariantów.

## 9. Kryteria akceptacji

- [ ] Pierwszy widok odpowiada wzorcowi siedmiu kafli A–G, z asymetrią, paletą i kolejnością ruchu.
- [ ] Wszystkie kafle kończą nieruchomo, bez powtarzania animacji i bez skoku layoutu.
- [ ] Kliknięcie menu wymienia treść i odtwarza wejście nowych kafli; nagłówek pozostaje stabilny.
- [ ] Bezpośrednie URL, odświeżenie, Wstecz/Dalej działają prawidłowo.
- [ ] Szybkie kliknięcia nie powodują zakleszczenia ani wyświetlenia niewłaściwej sekcji.
- [ ] Reduced motion działa bez przesunięć i opóźnień.
- [ ] Treść jest dostępna przy wyłączonym JS tam, gdzie architektura SSR na to pozwala; brak JS nie pozostawia niewidocznego tekstu.
- [ ] Brak poziomego scrolla przy szerokościach 320, 375, 768, 1024, 1440 i 1920 px.
- [ ] Klawiatura, focus, skip link, powiększenie tekstu 200%, kontrast i czytnik ekranu sprawdzone.
- [ ] Sprawdzone realne dane, stare URL, załączniki i stany błędów.
- [ ] Docelowe Core Web Vitals: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 (75. percentyl danych rzeczywistych, gdy dostępne).
- [ ] Testy przeglądarek Chromium, Firefox i Safari oraz urządzeń mobilnych.

## 10. Kolejność realizacji

1. Inwentaryzacja obecnego projektu i treści.
2. Tokeny, typografia, nagłówek, statyczny Bento Grid.
3. Motion proof of concept: siedem kafli, parametry referencyjne, przełączanie dwóch sekcji, reduced motion.
4. Routing, szablony podstron, integracja CMS.
5. Migracja, SEO, audyt dostępności i wydajności.
6. Testy regresji, przekierowania, wdrożenie.

## 11. Prompt startowy do Cursor

> Przeczytaj w całości LZS_DESIGN_SYSTEM.md i zbadaj istniejące repozytorium. Zaimplementuj najpierw działający layout strony głównej zgodny z siatką A–G oraz design tokens. Szczególny priorytet nadaj animacji z rozdziału 5: kafle wjeżdżają z różnych kierunków, mają stagger i po zakończeniu stoją nieruchomo; przy zmianie sekcji stare znikają, nowe wjeżdżają. Zachowaj stabilny nagłówek, dostępność, reduced motion i poprawne URL. Nie wymyślaj danych produkcyjnych ani nie zmieniaj stosu technologicznego bez uzasadnienia. Najpierw przedstaw krótki plan i listę plików do zmiany, następnie wdrażaj etapami, uruchom dostępne testy i opisz ograniczenia.

## 12. Ograniczenia dokumentu

Specyfikacja bazuje na uzgodnionej koncepcji i zrzucie demonstracji, nie na audycie kodu źródłowego lzs.pl. Przykłady kodu są wzorcami do adaptacji i nie zostały uruchomione w docelowym repozytorium. Paleta, hasła i przypisanie treści do kafli są decyzjami projektowymi do zatwierdzenia. Przed publikacją zweryfikuj rzeczywiste treści, identyfikację LZS oraz zgodność rozwiązania z wymaganiami organizacji.

export const site = {
  name: "Krajowe Zrzeszenie LZS",
  url: import.meta.env.VITE_SITE_URL || "https://lzs.pl",
  addPattern: "https://addpattern.pl",
  phoneNational: "+48667099565",
  phoneNationalDisplay: "667 099 565",
  helplineHours: "pon.–pt. 10:00–15:00",
  foundedYear: 1946,
  firstClub: "LZS Czarnowąsy",
  firstClubRegisteredOn: "16 marca",
  voivodeshipCount: 16,
  membersApproxThousands: 200,
  olympiansMin: 350,
} as const;

// Adres i profile social (Facebook, X, Instagram, TikTok) uzupełnić z belki
// i stopki produkcji https://lzs.pl/. Nie zgadywać ulicy ani adresów profili.
// Fakty hero (rok, WZ, członkowie, olimpijczycy): /kim-jestesmy/, mapa DOCS/current-map-site/.

/**
 * Jedno miejsce na wszystkie dane strony (źródło: ogłoszenie OLX 746825766 + decyzje z 2026-10-02).
 * Puste pola ("") ukrywają odpowiadające im elementy strony. Po dodaniu opinii i zdjęć
 * ustaw `isLaunched: true`, żeby Google zaczął indeksować stronę.
 */
export const site = {
  isLaunched: true,
  url: "https://gitarawarszawa.pl",
  teacherName: "Piotr Romańczuk",
  firstName: "Piotr",
  district: "Praga-Północ",
  districtLocative: "na Pradze-Północ",
  city: "Warszawa",
  cityLocative: "Warszawie",
  email: "p.romanczuk@gmail.com",
  phoneDisplay: "513 602 768" as string,
  phoneHref: "tel:+48513602768" as string,
  address: {
    street: "ul. Szwedzka",
    /** Do zdań „przy …”, „na …” (miejscownik). */
    streetLocative: "ul. Szwedzkiej",
    postalCode: "03-420",
    transit: "Metro M2, stacja Szwedzka",
    transitEn: "Metro M2 Szwedzka",
    parking: "" as string,
    /** Przybliżone współrzędne ul. Szwedzkiej przy metrze (schema.org geo) — uściślić po weryfikacji wizytówki. */
    geo: { latitude: 52.2598, longitude: 21.0458 },
  },
  /** Godziny lekcji (schema.org openingHoursSpecification) — jak w wizytówce Google. Weekend wg grafiku Cal.com. */
  openingHours: [{ days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "18:30", closes: "21:30" }],
  /** Link do mapy (schema.org hasMap) — publiczny odpowiednik mapsEmbedUrl. */
  mapsUrl: "https://www.google.com/maps?q=ul.+Szwedzka,+Praga-P%C3%B3%C5%82noc,+Warszawa",
  /** Wydarzenie Cal.com (60 min, stacjonarnie) — rezerwacje trafiają do Strummy przez webhook. */
  calLink: "romanczukpiotr/gitara-lekcja",
  isScheduleFull: false,
  /** Do tylu wolnych lekcji w tygodniu pokazujemy liczbę („Zostały 3…”); powyżej — najbliższy wolny termin. */
  scarcityThreshold: 10,
  /** Ocena z wizytówki Google — puste do czasu założenia wizytówki i zebrania opinii. */
  googleRating: { rating: "" as string, reviewCount: "" as string },
  minAge: "13",
  /** Minimum ćwiczeń dziennie — warunek gwarancji wyniku dla dorosłych. */
  practiceMinutes: "15",
  cancelHours: "12",
  payment: "gotówka, BLIK lub przelew",
  prices: { single: "120", monthly: "480", lessonMinutes: "60" },
  credentials: {
    education: "Szkoła muzyczna I stopnia",
    stage: "Doświadczenie sceniczne — współpraca z wieloma uznanymi artystami w Polsce",
  },
  links: {
    googleProfile: "" as string,
    googleReviews: "" as string,
    instagram: "" as string,
    youtube: "" as string,
    homepage: "https://romanczuk.online",
  },
  /** Mapa bez klucza API (zapytanie o ulicę); po założeniu wizytówki podmień na „Umieść mapę”. */
  mapsEmbedUrl: "https://www.google.com/maps?q=ul.+Szwedzka,+Praga-P%C3%B3%C5%82noc,+Warszawa&output=embed",
  /** Link YouTube (np. https://www.youtube-nocookie.com/embed/ID); pusty = placeholder. */
  introVideoUrl: "" as string,
} as const;

export const nav = [
  { href: "/#lekcje", label: "Lekcje" },
  { href: "/#cennik", label: "Cennik" },
  { href: "/#o-mnie", label: "O mnie" },
  { href: "/#opinie", label: "Opinie" },
  { href: "/#faq", label: "FAQ" },
  { href: "/poradnik", label: "Poradnik" },
] as const;

/** Domyślny obrazek podglądu (Open Graph) — strony bez własnego zdjęcia. */
export const OG_IMAGE = { url: "/images/gitara-hero.jpg", width: 960, height: 640 };

export const BOOKING_HREF = "/#rezerwacja";

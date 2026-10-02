/**
 * Jedno miejsce na wszystkie dane strony. Pola w [nawiasach] to treść do uzupełnienia —
 * po ich wypełnieniu ustaw `isLaunched: true`, żeby Google zaczął indeksować stronę.
 */
export const site = {
  isLaunched: false,
  url: "https://gitara.romanczuk.online",
  teacherName: "[Imię Nazwisko]",
  firstName: "[Imię]",
  district: "[dzielnica]",
  city: "[miasto]",
  cityLocative: "[mieście]",
  phoneDisplay: "+48 [000 000 000]",
  phoneHref: "tel:+48000000000",
  address: {
    street: "[Ulica, numer]",
    postalCode: "[00-000]",
    transit: "[Linie tramwaju/autobusu, przystanek, ile minut pieszo]",
    parking: "[Informacja o parkingu]",
  },
  calLink: "romanczukpiotr/gitara-lekcja",
  isScheduleFull: false,
  stats: { rating: "[ocena]", reviewCount: "[liczba]", yearsTeaching: "[X]", students: "[liczba]" },
  minAge: "[X]",
  cancelHours: "[X]",
  payment: "[gotówka / BLIK / przelew]",
  prices: { single: "[CENA]", monthly: "[CENA]", lessonMinutes: "[45/60]" },
  links: {
    googleProfile: "#",
    googleReviews: "#",
    instagram: "#",
    youtube: "#",
    homepage: "https://romanczuk.online",
  },
  /** Adres „Udostępnij → Umieść mapę” z Google Maps; pusty = placeholder. */
  mapsEmbedUrl: "",
  /** Link YouTube (np. https://www.youtube-nocookie.com/embed/ID); pusty = placeholder. */
  introVideoUrl: "",
} as const;

export const nav = [
  { href: "/#lekcje", label: "Lekcje" },
  { href: "/#cennik", label: "Cennik" },
  { href: "/#o-mnie", label: "O mnie" },
  { href: "/#opinie", label: "Opinie" },
  { href: "/#faq", label: "FAQ" },
] as const;

export const BOOKING_HREF = "/#rezerwacja";

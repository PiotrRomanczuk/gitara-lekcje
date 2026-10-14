import type { FaqItem } from "./content";

/** Orientacyjnie ok. 2 minuty na stację metra M2 — czasy poniżej wynikają z tej reguły, nie z rozkładu jazdy. */
export type TransitStop = { station: string; minutes: number; note?: string };

/** Na wschód od Szwedzkiej, po kolei (Bródno to koniec linii). */
export const eastStops: TransitStop[] = [
  { station: "Targówek Mieszkaniowy", minutes: 2, note: "sąsiednia stacja" },
  { station: "Trocka", minutes: 4 },
  { station: "Zacisze", minutes: 6 },
  { station: "Kondratowicza", minutes: 8 },
  { station: "Bródno", minutes: 10, note: "koniec linii" },
];

/** Na zachód od Szwedzkiej, wybrane stacje w kolejności jazdy. */
export const westStops: TransitStop[] = [
  { station: "Dworzec Wileński", minutes: 2, note: "sąsiednia stacja" },
  { station: "Stadion Narodowy", minutes: 4 },
  { station: "Centrum Nauki Kopernik", minutes: 6 },
  { station: "Nowy Świat-Uniwersytet", minutes: 8 },
  { station: "Świętokrzyska", minutes: 10, note: "przesiadka na M1" },
  { station: "Rondo Daszyńskiego", minutes: 14 },
];

export const transitFaq: FaqItem[] = [
  {
    q: "Jak dojechać na lekcję gitary z Targówka, Bródna i Zacisza?",
    a: "Metrem M2 w stronę zachodu, bez przesiadek. Z Targówka Mieszkaniowego to sąsiednia stacja (ok. 2 min), z Zacisza ok. 6 min, z Kondratowicza ok. 8 min, a z Bródna, czyli z końca linii, ok. 10 min. Od wyjścia z metra do mojej sali na ul. Szwedzkiej to kilka kroków, więc po pracy zdążysz na lekcję od 18:30.",
  },
  {
    q: "Czy dojadę na lekcje z Pragi-Południe i Gocławia?",
    a: "Tak. Tramwajem lub autobusem dojedź do Dworca Wileńskiego, a stamtąd jedna stacja metra M2 w stronę Bródna i jesteś na Szwedzkiej. Czas zależy od linii i pory dnia, więc przy planowaniu lekcji po pracy sprawdź trasę w aplikacji z rozkładem jazdy.",
  },
  {
    q: "Jak dojechać ze Śródmieścia, Woli i centrum?",
    a: "Z Nowego Światu-Uniwersytetu to ok. 8 min metrem M2, ze Świętokrzyskiej ok. 10 min, a z Ronda Daszyńskiego ok. 14 min — wszystko jedną linią, bez przesiadek. Jeśli jedziesz linią M1, przesiadasz się na Świętokrzyskiej na M2 w stronę Bródna.",
  },
  {
    q: "Czy z Dworca Wileńskiego albo Stadionu Narodowego jest blisko?",
    a: "Tak. Dworzec Wileński to sąsiednia stacja po zachodniej stronie Szwedzkiej (ok. 2 min), a ze Stadionu Narodowego jedziesz ok. 4 min. Dojazd jest łatwy także dla osób, które przesiadają się tam z tramwaju lub autobusu.",
  },
];

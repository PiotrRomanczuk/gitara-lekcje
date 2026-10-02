import { site } from "./site";

export type FaqItem = { q: string; a: string };

const { prices, minAge, cancelHours } = site;

export const homeFaq: FaqItem[] = [
  {
    q: "Ile kosztuje lekcja?",
    a: `Pojedyncza lekcja kosztuje ${prices.single} zł za ${prices.lessonMinutes} minut, pakiet 4 lekcji ${prices.monthly} zł miesięcznie. Pierwsza, próbna lekcja (30 min) jest bezpłatna.`,
  },
  {
    q: "Od ilu lat dziecko może zacząć?",
    a: `Zwykle od ${minAge} lat. Ważniejsze od wieku jest to, czy dziecko chce grać i potrafi skupić się przez ok. 30 minut. Sprawdzimy to na lekcji próbnej.`,
  },
  {
    q: "Czy muszę mieć własną gitarę?",
    a: "Na lekcji próbnej nie — gitarę zapewniam. Do ćwiczeń w domu potrzebny jest własny instrument; podpowiem, jaki kupić w Twoim budżecie.",
  },
  {
    q: "Ile trwa nauka pierwszej piosenki?",
    a: "Prostą piosenkę na kilku akordach większość uczniów gra po [X] tygodniach regularnych ćwiczeń.",
  },
  {
    q: "Co jeśli muszę odwołać lekcję?",
    a: `Lekcję odwołaną do ${cancelHours} h przed terminem przekładamy bez opłat. Później lekcja przepada.`,
  },
  {
    q: "Czy dorosły zaczynający od zera da radę?",
    a: "Tak. Dorośli często uczą się szybciej, bo wiedzą, czego chcą. Plan dopasowuję do tego, ile masz czasu na ćwiczenia.",
  },
];

export const kidsFaq: FaqItem[] = [
  {
    q: "Od ilu lat dziecko może zacząć?",
    a: `Zwykle od ${minAge} lat. Młodsze dzieci zaczynają na mniejszej gitarze (1/2 lub 3/4) i krótszych lekcjach.`,
  },
  {
    q: "Jaką gitarę kupić dziecku?",
    a: "Rozmiar zależy od wzrostu. Na lekcji próbnej sprawdzimy, który pasuje, i podpowiem konkretne modele w budżecie [kwota] zł.",
  },
  {
    q: "Ile dziecko powinno ćwiczyć w domu?",
    a: "10–15 minut dziennie wystarczy. Zadania na tydzień są w aplikacji, więc wiesz, co ćwiczyć.",
  },
  {
    q: "Co jeśli dziecko straci zapał?",
    a: "Zmieniamy repertuar na piosenki, które dziecko teraz lubi. Pakiet można zakończyć z końcem miesiąca.",
  },
  {
    q: "Czy mogę być obecny na lekcji?",
    a: "Tak. Możesz zostać w sali albo poczekać w poczekalni.",
  },
];

export type Review = { name: string; role: string; text: string };

export const reviews: Review[] = [
  { name: "[Imię]", role: "Rodzic ucznia", text: "[Treść opinii z Google, 2–3 zdania]" },
  { name: "[Imię]", role: "Uczeń dorosły", text: "[Treść opinii z Google, 2–3 zdania]" },
  { name: "[Imię]", role: "Rodzic ucznia", text: "[Treść opinii z Google, 2–3 zdania]" },
];

export type StudentClip = { label: string; videoUrl: string };

export const studentClips: StudentClip[] = [
  { label: "NAGRANIE: [utwór]\n[imię], [wiek] lat · po [X] mies.", videoUrl: "" },
  { label: "NAGRANIE: [utwór]\n[imię], uczeń dorosły", videoUrl: "" },
  { label: "NAGRANIE: [utwór]\n[imię], [wiek] lat", videoUrl: "" },
];

/** Riffy z projektu — dekoracyjna tabulatura między sekcjami. */
export const riffs = {
  hero: [
    "e|---------0-----------------3---------",
    "B|-----1-------1-------0-------0-------",
    "G|---0-----------0---0-----------0-----",
    "D|-2-------------------------------0---",
    "A|-3-------------------2---------------",
    "E|-----------------------3-------------",
  ],
  pricing: [
    "e|-----------------|-----------------",
    "B|-----1-----1-----|-----3-----3-----",
    "G|---2---2-----2---|---0---0-----0---",
    "D|-2-----------2---|-----------------",
    "A|-0---------------|-2---------------",
    "E|-----------------|-3---------------",
  ],
  kids: [
    "e|---0-------0---|---3-------3---",
    "B|-----1-------1-|-----0-------0-",
    "G|-------0-------|-------0-------",
    "D|---------------|---------------",
    "A|-3-------------|-2-------------",
    "E|---------------|-3-------------",
  ],
};

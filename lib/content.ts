import { site } from "./site";

export type FaqItem = { q: string; a: string };

const { prices, minAge, cancelHours } = site;

export const homeFaq: FaqItem[] = [
  {
    q: "Ile kosztuje lekcja?",
    a: `${prices.single} zł za pełną godzinę zegarową (${prices.lessonMinutes} minut). Pakiet 4 lekcji ze stałym terminem co tydzień kosztuje ${prices.monthly} zł miesięcznie i jest płatny z góry. Płatność: ${site.payment}.`,
  },
  {
    q: "Jak wygląda pierwsza lekcja?",
    a: "To pełna, normalna lekcja. Sprawdzam poziom i predyspozycje muzyczne, pytam, co chcesz grać, i od razu zaczynamy grać. Na koniec ustalamy plan na kolejne tygodnie.",
  },
  {
    q: "Od ilu lat można zacząć?",
    a: `Uczę młodzież od ${minAge} lat i dorosłych w każdym wieku — od zupełnych początków po zaawansowane zagadnienia.`,
  },
  {
    q: "Czy muszę mieć własną gitarę?",
    a: "Do ćwiczeń w domu potrzebny jest własny instrument. Jeśli dopiero go wybierasz, podpowiem, jaką gitarę akustyczną lub elektryczną kupić w Twoim budżecie.",
  },
  {
    q: "Co jeśli muszę odwołać lekcję?",
    a: `Lekcję odwołaną najpóźniej ${cancelHours} h przed terminem przekładamy bez opłat. Później lekcja przepada.`,
  },
  {
    q: "Czy dorosły zaczynający od zera da radę?",
    a: "Tak. Dorośli często uczą się szybciej, bo wiedzą, czego chcą. Plan dopasowuję do tego, ile masz czasu na ćwiczenia, bez stresu i presji.",
  },
  {
    q: "Do you teach in English?",
    a: "Yes — lessons are also available in English. Book a lesson in the calendar below and mention it in the form.",
  },
];

export const youthFaq: FaqItem[] = [
  {
    q: "Od ilu lat można zapisać dziecko?",
    a: `Od ${minAge} lat. Wtedy nastolatek zwykle sam wie, jakiej muzyki chce słuchać i grać, a to najlepszy motor do ćwiczeń.`,
  },
  {
    q: "Akustyczna czy elektryczna na początek?",
    a: "Zależy od muzyki, którą nastolatek lubi. Na pierwszej lekcji sprawdzimy, co mu pasuje, i podpowiem konkretny instrument w Waszym budżecie.",
  },
  {
    q: "Ile trzeba ćwiczyć w domu?",
    a: "10–15 minut dziennie wystarczy. Zadania na tydzień są w aplikacji, więc wiadomo, co ćwiczyć.",
  },
  {
    q: "Co jeśli zapał minie?",
    a: "Zmieniamy repertuar na utwory, których nastolatek teraz słucha. Pakiet można zakończyć z końcem miesiąca.",
  },
  {
    q: "Skąd mam wiedzieć, jak idą postępy?",
    a: "Po każdej lekcji w aplikacji Strummy jest notatka: co było na lekcji, co ćwiczyć i jakie piosenki już wychodzą.",
  },
];

/** Opinie uczniów (OLX i serwis z korepetycjami); słowa bez zmian, poprawiona tylko typografia. */
export type Review = { name: string; role?: string; text: string };

export const reviews: Review[] = [
  {
    name: "Michał",
    text: "Piotrek potrafi dostosować zajęcia do poziomu ucznia, respektuje też gust muzyczny, czyli nie muszę ćwiczyć utworów, które mi się nie podobają. Zgrabnie wplata w praktykę kontekst teorii muzyki.",
  },
  {
    name: "Krzysztof",
    role: "Gitara klasyczna",
    text: "Gdyby nie Pan Piotr, to chyba nigdy bym nie ruszył z miejsca, jeśli chodzi o naukę gry na gitarze klasycznej. Zawsze wstrzymywało mnie „że nie dam rady, to nie dla mnie” i tym podobne wymówki. (…) Bardzo serdecznie polecam.",
  },
  {
    name: "Kuba",
    text: "Atmosfera petarda do pośmiania i pogadania o wszystkim i niczym, a merytoryka na zajęciach czysta profeska.",
  },
  {
    name: "Gosia",
    text: "Polecam, komunikatywny i otwarty człowiek, ogromny repertuar piosenek. Piotr jest sympatycznym i cierpliwym, ale też wymagającym nauczycielem. Potrafi pochwalić, ale także udzielić reprymendy, aby zmotywować mocniej do ćwiczeń.",
  },
  {
    name: "Edyta",
    text: "Mistrz! Ocena celująca :) Wspaniały człowiek, nauczyciel z ogromnym podejściem do dzieci i młodzieży… Gdyby więcej takich nauczycieli było, dzieci dużo chętniej przyswajałyby wiedzę.",
  },
  {
    name: "Marta",
    text: "Wspaniały nauczyciel. Myślę, że nauczy grać na gitarze każdego, skoro udało mu się ze mną :) Pełen profesjonalizm. Polecam z całego serca!",
  },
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
  youth: [
    "e|---0-------0---|---3-------3---",
    "B|-----1-------1-|-----0-------0-",
    "G|-------0-------|-------0-------",
    "D|---------------|---------------",
    "A|-3-------------|-2-------------",
    "E|---------------|-3-------------",
  ],
};

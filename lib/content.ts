import { site } from "./site";

export type FaqItem = { q: string; a: string };

const { prices, cancelHours, practiceMinutes } = site;

/**
 * Gwarancja wyniku dla dorosłych (pakiet miesięczny) — decyzja z 2026-10-05, docs/2026-10-05-hormozi-landing-dorosli.md.
 * Jedno źródło tekstu dla Hero, cennika, rezerwacji i FAQ.
 */
export const guarantee = {
  promise: "Pierwsze piosenki w 3 miesiące — nawet jeśli nigdy nie trzymałeś gitary.",
  short: `Po 3 miesiącach grasz pierwsze piosenki, po pół roku uczysz się nowych sam. Ćwiczysz ${practiceMinutes} minut, 5 dni w tygodniu — jeśli wynik nie przyjdzie, uczę Cię dalej za darmo (do 12 lekcji).`,
};

/** Notatki z lekcji: z nagrania audio, które usuwam po przygotowaniu notatki. */
export const lessonNotes =
  "Po każdej lekcji dostajesz osobistą notatkę: co ćwiczyliśmy, co Ci wyszło i nad czym pracujesz w tym tygodniu. Przygotowuję ją z nagrania audio lekcji, więc nic nie umyka. Nagrywam tylko za Twoją zgodą, o którą pytam na pierwszej lekcji. Nagranie służy tylko do notatki i kasuję je zaraz po jej napisaniu.";

/** Koszt startu — potwierdzone przez Piotra 2026-12-28. */
export const startCost = `Zaczynasz od jednej lekcji za ${prices.single} zł, o pakiecie decydujesz później.`;

/** Odpowiedź „Czy muszę mieć własną gitarę?” — gitara na miejscu potwierdzona przez Piotra 2026-12-28. */
export const noGuitarNeeded =
  "Na pierwszą lekcję nie — gitarę mam na miejscu. Do ćwiczeń w domu potrzebny jest już własny instrument. Jeśli dopiero go wybierasz, podpowiem, jaką gitarę akustyczną lub elektryczną kupić w Twoim budżecie.";

export const homeFaq: FaqItem[] = [
  {
    q: "Ile kosztuje lekcja?",
    a: `${prices.single} zł za pełną godzinę zegarową (${prices.lessonMinutes} minut). Pakiet 4 lekcji ze stałym terminem co tydzień kosztuje ${prices.monthly} zł miesięcznie i jest płatny z góry. ${startCost} Płatność: ${site.payment}.`,
  },
  {
    q: "Jak działa gwarancja?",
    a: `Dotyczy pakietu miesięcznego. Po 12 lekcjach grasz podstawowe akordy otwarte (C, G, D, A, E, Am, Em, Dm) i 3 wybrane razem piosenki od początku do końca. Po 24 lekcjach samodzielnie uczysz się nowej, prostej piosenki z akordów. Warunki: ćwiczysz co najmniej ${practiceMinutes} minut, 5 razy w tygodniu (zapisane w aplikacji), a przerwy w pakiecie nie przekraczają 2 tygodni na kwartał. Jeśli wynik nie przyjdzie, kolejne lekcje są za darmo, aż przyjdzie — maksymalnie 12 lekcji. Szczegóły w regulaminie zajęć.`,
  },
  {
    q: "Czy w moim wieku nie jest za późno?",
    a: "Nie. Dorośli często uczą się szybciej, bo wiedzą, czego chcą. Zaczynamy od kilku prostych akordów i piosenki, którą lubisz, a tempo dopasowuję do Ciebie — bez stresu i presji.",
  },
  {
    q: "Nie mam słuchu. Czy dam radę?",
    a: "Słuch się ćwiczy tak samo jak palce. Na pierwszej lekcji sprawdzam predyspozycje, a do grania piosenek z akordów wystarczy to, co budujemy krok po kroku.",
  },
  {
    q: "Ile muszę ćwiczyć?",
    a: `${practiceMinutes} minut dziennie, 5 dni w tygodniu. Co ćwiczyć, masz rozpisane w aplikacji Strummy, więc nie tracisz czasu na zastanawianie się.`,
  },
  {
    q: "Bolą mnie palce, a chwyt F wydaje się niemożliwy.",
    a: "To normalne przez pierwsze tygodnie — opuszki twardnieją. Barré zostawiamy na później i zaczynamy od akordów, które wychodzą od razu.",
  },
  {
    q: "Nagrywasz lekcje?",
    a: "Tylko za Twoją zgodą — zapytam o nią na pierwszej lekcji. Nagrywam samo audio i wyłącznie po to, żeby przygotować Twoją osobistą notatkę. Nagrania nie udostępniam ani nie przechowuję — kasuję je zaraz po napisaniu notatki. Bez zgody lekcja wygląda tak samo, tylko bez nagrania.",
  },
  {
    q: "Jak wygląda pierwsza lekcja?",
    a: "To pełna, normalna lekcja. Sprawdzam poziom i predyspozycje muzyczne, pytam, co chcesz grać, i od razu zaczynamy grać. Na koniec ustalamy plan na kolejne tygodnie.",
  },
  {
    q: "Czy muszę mieć własną gitarę?",
    a: noGuitarNeeded,
  },
  {
    q: "Co jeśli muszę odwołać lekcję?",
    a: `Lekcję odwołaną najpóźniej ${cancelHours} h przed terminem przekładamy bez opłat. Później lekcja przepada.`,
  },
  {
    q: "Do you teach in English?",
    a: "Yes — lessons are also available in English (details: gitarawarszawa.pl/en). Book a lesson in the calendar below and mention in the form that you'd like it in English.",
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
    name: "Marta",
    text: "Wspaniały nauczyciel. Myślę, że nauczy grać na gitarze każdego, skoro udało mu się ze mną :) Pełen profesjonalizm. Polecam z całego serca!",
  },
];

export type StudentClip = { label: string; videoUrl: string };

export const studentClips: StudentClip[] = [
  { label: "NAGRANIE: [utwór]\n[imię], uczeń dorosły · po [X] mies.", videoUrl: "" },
  { label: "NAGRANIE: [utwór]\n[imię], uczeń dorosły", videoUrl: "" },
  { label: "NAGRANIE: [utwór]\n[imię], wrócił do gitary po latach", videoUrl: "" },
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
};

import type { PreLesson } from "./types";

export const fromZero: PreLesson = {
  slug: "od-zera",
  calLevels: ["Zaczynam od zera"],
  levelName: "Zaczynam od zera",
  title: "Pierwsze dwa chwyty, zanim się spotkamy",
  intro:
    "Nie musisz nic umieć przed pierwszą lekcją. Jeśli jednak masz już gitarę, te 15 minut dziennie sprawi, że na lekcji od razu zagramy coś, co brzmi jak muzyka, zamiast zaczynać od nazw strun.",
  sections: [
    {
      id: "jak-trzymac",
      title: "Jak trzymać gitarę",
      list: [
        "Usiądź na krześle bez podłokietników, plecy proste, stopy płasko na podłodze.",
        "Wcięcie gitary oprzyj na prawym udzie (jeśli jesteś praworęczny), gryf lekko w górę.",
        "Prawa ręka leży na pudle, dłoń nad otworem rezonansowym. Lewa obejmuje gryf od spodu — kciuk za gryfem, nie nad nim.",
        "Ramiona luźno. Jeśli coś zaczyna boleć w barku albo nadgarstku, zrób przerwę i rozluźnij dłoń.",
      ],
    },
    {
      id: "struny-i-palce",
      title: "Struny, progi i palce",
      paragraphs: [
        "Struny od najgrubszej (najbliżej Ciebie) do najcieńszej to: E, A, D, G, H, e. W Polsce piątą strunę nazywamy H, w internecie zobaczysz B — to ta sama struna.",
        "Progi to metalowe poprzeczki na gryfie, liczone od główki. Palce lewej ręki numerujemy: 1 — wskazujący, 2 — środkowy, 3 — serdeczny, 4 — mały.",
        "Przyciskaj strunę tuż przed progiem (nie na nim i nie w połowie pola), samym czubkiem palca.",
      ],
    },
    {
      id: "strojenie",
      title: "Nastrój gitarę",
      paragraphs: [
        "Pobierz darmową aplikację-stroik na telefon. Graj po jednej strunie i kręć kluczem, aż aplikacja pokaże właściwą nutę (E, A, D, G, H, e). Rób to przed każdym ćwiczeniem — nawet dobra gitara rozstraja się z dnia na dzień.",
      ],
    },
    {
      id: "chwyty",
      title: "Dwa pierwsze chwyty: e-moll i a-moll",
      paragraphs: [
        "Zapis 022000 to progi od najgrubszej struny: 0 — gra pusta struna, x — tej struny nie grasz.",
      ],
      chords: [
        { name: "Em (e-moll)", frets: "022000", fingers: ["Palec 2 — struna A, 2. próg", "Palec 3 — struna D, 2. próg", "Grasz wszystkie 6 strun"] },
        { name: "Am (a-moll)", frets: "x02210", fingers: ["Palec 1 — struna H, 1. próg", "Palec 2 — struna D, 2. próg", "Palec 3 — struna G, 2. próg", "Grasz od struny A (bez najgrubszej)"] },
      ],
    },
    {
      id: "bicie",
      title: "Pierwsze bicie",
      list: [
        "Uderzaj kciukiem albo kostką w dół, przez wszystkie grane struny: 4 równe uderzenia na jeden chwyt.",
        "Po każdym chwycie zagraj struny po kolei, jedną po drugiej. Jeśli któraś brzęczy albo jest głucha, popraw palec — zwykle jest za daleko od progu albo dotyka sąsiedniej struny.",
        "Potem zmieniaj: 4 × Em, 4 × Am, i od nowa. Powoli — płynność przyjdzie sama.",
      ],
    },
    {
      id: "bol-palcow",
      title: "Bolą Cię opuszki? To normalne",
      paragraphs: [
        "Przez pierwsze 2–3 tygodnie opuszki lewej ręki bolą, potem twardnieją. Lepiej ćwiczyć krótko codziennie niż godzinę raz w tygodniu. Ostry ból w nadgarstku albo drętwienie to sygnał do przerwy.",
      ],
    },
  ],
  practice: [
    { minutes: 3, task: "Strojenie i rozluźnienie dłoni" },
    { minutes: 5, task: "Em: ułóż chwyt, sprawdź każdą strunę, puść, powtórz" },
    { minutes: 5, task: "Am: to samo, potem zmiany Em ↔ Am po 4 uderzenia" },
    { minutes: 2, task: "Zmiany z zamkniętymi oczami — palce uczą się drogi" },
  ],
  bringToLesson: [
    "Swoją gitarę, jeśli już ją masz (jeśli nie — pogadamy, jaką kupić).",
    "Tytuły 3 piosenek, które chcesz zagrać — od nich ułożymy plan.",
    "Pytania: wszystko, co było niejasne w tej lekcji.",
  ],
};

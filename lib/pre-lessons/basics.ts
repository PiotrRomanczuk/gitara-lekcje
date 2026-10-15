import type { PreLesson } from "./types";

export const basics: PreLesson = {
  slug: "podstawy",
  calLevels: ["Podstawowy"],
  levelName: "Podstawowy",
  title: "Płynne zmiany chwytów i pierwszy rytm",
  intro:
    "Znasz już kilka chwytów, ale zmiany między nimi się sypią, a piosenki nie brzmią jak w oryginale? To najczęstszy moment, w którym nauka utyka. Ta lekcja przygotuje dwie rzeczy, nad którymi popracujemy razem: płynność zmian i rytm.",
  sections: [
    {
      id: "sprawdz-chwyty",
      title: "Sprawdź pięć podstawowych chwytów",
      paragraphs: [
        "Zapis to progi od najgrubszej struny (E A D G H e); 0 — pusta struna, x — nie grasz. Zagraj każdy chwyt i każdą strunę osobno — wszystkie mają dźwięczeć.",
      ],
      chords: [
        { name: "Em", frets: "022000", fingers: ["Palec 2 — A, 2. próg", "Palec 3 — D, 2. próg"] },
        { name: "Am", frets: "x02210", fingers: ["Palec 1 — H, 1. próg", "Palec 2 — D, 2. próg", "Palec 3 — G, 2. próg"] },
        { name: "C", frets: "x32010", fingers: ["Palec 1 — H, 1. próg", "Palec 2 — D, 2. próg", "Palec 3 — A, 3. próg"] },
        { name: "G", frets: "320003", fingers: ["Palec 1 — A, 2. próg", "Palec 2 — E, 3. próg", "Palec 3 — e, 3. próg"] },
        { name: "D", frets: "xx0232", fingers: ["Palec 1 — G, 2. próg", "Palec 2 — e, 2. próg", "Palec 3 — H, 3. próg", "Grasz od struny D"] },
      ],
    },
    {
      id: "minuta-zmian",
      title: "Ćwiczenie „jedna minuta”",
      list: [
        "Wybierz parę chwytów, np. G i C. Włącz stoper na 60 sekund.",
        "Zmieniaj chwyt tam i z powrotem, uderzając raz po każdej zmianie. Licz zmiany.",
        "Zapisz wynik na kartce z datą. Codziennie te same pary: G–C, C–D, D–Em, Em–Am.",
        "Po tygodniu zobaczysz, jak wynik rośnie — to najprostszy dowód, że ćwiczenie działa.",
      ],
    },
    {
      id: "rytm",
      title: "Rytm, który pasuje do setek piosenek",
      paragraphs: [
        "Licz na głos: „raz, dwa i, trzy i, cztery i”. Bicie: ↓ ↓↑ ↑↓↑ (dół, dół-góra, góra-dół-góra). Na „trzy” ręka idzie w dół, ale nie dotyka strun — dzięki temu nie gubisz rytmu.",
        "Najważniejsza zasada: prawa ręka cały czas się rusza w górę i w dół, jak wahadło. Zmieniasz tylko to, czy trafia w struny.",
      ],
    },
    {
      id: "progresja",
      title: "Połącz wszystko: G – D – Em – C",
      paragraphs: [
        "Ta kolejność chwytów stoi za mnóstwem popularnych piosenek. Graj jeden takt rytmu na każdy chwyt i powtarzaj w kółko. Zacznij wolno — lepiej równo i wolno niż szybko z przerwami na zmianę chwytu.",
      ],
    },
  ],
  practice: [
    { minutes: 2, task: "Strojenie" },
    { minutes: 5, task: "„Jedna minuta” na dwóch parach chwytów, zapisz wyniki" },
    { minutes: 4, task: "Rytm ↓ ↓↑ ↑↓↑ na jednym chwycie (Em), aż ręka sama trzyma tempo" },
    { minutes: 4, task: "G – D – Em – C z tym rytmem" },
  ],
  bringToLesson: [
    "Kartkę z wynikami „jednej minuty” — od nich zaczniemy.",
    "Tytuły 3 piosenek, które chcesz grać, i tę, na której ostatnio utknąłeś.",
    "Swoją gitarę.",
  ],
};

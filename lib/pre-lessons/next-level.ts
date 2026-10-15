import type { PreLesson } from "./types";

export const nextLevel: PreLesson = {
  slug: "dalej",
  calLevels: ["Średniozaawansowany", "Zaawansowany"],
  levelName: "Średniozaawansowany lub zaawansowany",
  title: "Znajdź, co Cię blokuje, zanim się spotkamy",
  intro:
    "Grasz już piosenki, ale czujesz, że stoisz w miejscu? Zwykle blokuje jedna konkretna rzecz: barré, rytm, granie ze słuchu albo brak pomysłu na solówkę. Ta lekcja pomoże ją nazwać, żeby pierwsza lekcja poszła prosto w to, co da Ci największy skok.",
  sections: [
    {
      id: "diagnoza",
      title: "Krótka diagnoza: co Cię zatrzymuje?",
      list: [
        "Chwyty barré (F, Bm) brzęczą albo zmiana na nie trwa za długo.",
        "Grasz równo sam, ale z nagraniem albo z metronomem się rozjeżdżasz.",
        "Umiesz grać z tabulatury, ale nie potrafisz ułożyć piosenki ze słuchu.",
        "Chcesz zagrać solówkę albo improwizować, ale nie wiesz, od czego zacząć.",
        "Zaznacz jedną albo dwie — od nich ułożymy plan.",
      ],
    },
    {
      id: "metronom",
      title: "Test metronomu",
      paragraphs: [
        "Włącz metronom (darmowa aplikacja) na 60 uderzeń na minutę. Zagraj dowolną znaną progresję, jedno uderzenie w dół na każde kliknięcie. Jeśli jest równo, dodawaj po 5 uderzeń, aż zaczniesz się gubić. Zapisz to tempo — to Twój punkt startowy.",
      ],
    },
    {
      id: "barre",
      title: "Barré bez frustracji: zacznij od małego F",
      paragraphs: [
        "Zanim zagrasz pełne F, zagraj jego wersję na czterech strunach. Palec 1 kładzie się płasko na dwóch najcieńszych strunach — to mini barré, które uczy dokładnie tego samego ruchu.",
      ],
      chords: [
        { name: "Mały F", frets: "xx3211", fingers: ["Palec 1 — H i e, 1. próg (płasko)", "Palec 2 — G, 2. próg", "Palec 3 — D, 3. próg", "Grasz od struny D"] },
      ],
    },
    {
      id: "pentatonika",
      title: "Pierwsza skala do solówek: pentatonika a-moll",
      paragraphs: [
        "Grasz od dołu (struna E) do góry i z powrotem, po jednej nucie na uderzenie metronomu. Palec 1 na 5. progu, palce 3 i 4 na 7. i 8. To pierwszy „kształt”, z którego bierze się większość rockowych i bluesowych solówek.",
      ],
      tab: [
        "e|---------------------5-8-|",
        "H|-----------------5-8-----|",
        "G|-------------5-7---------|",
        "D|---------5-7-------------|",
        "A|-----5-7-----------------|",
        "E|-5-8---------------------|",
      ],
    },
    {
      id: "nagranie",
      title: "Nagraj się",
      paragraphs: [
        "Nagraj telefonem jedną piosenkę, którą grasz najlepiej — od początku do końca, bez poprawek. Posłuchaj raz i zapisz trzy rzeczy, które Ci przeszkadzają. Przynieś nagranie na lekcję: to najszybszy sposób, żebym usłyszał, gdzie jesteś.",
      ],
    },
  ],
  practice: [
    { minutes: 3, task: "Strojenie i rozgrzewka: pentatonika w górę i w dół, wolno" },
    { minutes: 5, task: "Mały F: ułóż, sprawdź każdą strunę, zmiany C ↔ mały F" },
    { minutes: 5, task: "Znana progresja z metronomem, od zapisanego tempa" },
    { minutes: 2, task: "Jedno nagranie dziennie — tylko słuchasz, nie oceniasz" },
  ],
  bringToLesson: [
    "Zaznaczone 1–2 punkty z diagnozy.",
    "Swoje tempo z testu metronomu i nagranie piosenki.",
    "Tytuły 3 utworów, które chcesz opanować w najbliższych miesiącach.",
  ],
};

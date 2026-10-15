/** Chwyt zapisany od najgrubszej struny: E A D G H e; x = nie grasz, 0 = pusta struna. */
export type ChordShape = { name: string; frets: string; fingers: string[] };

export type PreLessonSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  list?: string[];
  chords?: ChordShape[];
  /** Tabulatura do przepisania z kartki — wiersze od struny e (góra) do E (dół). */
  tab?: string[];
};

export type PracticeStep = { minutes: number; task: string };

/**
 * Lekcja wstępna wysyłana mailem po rezerwacji, zależnie od poziomu z formularza Cal.com.
 * Strony są poza indeksem Google — czytają je tylko zapisani uczniowie.
 */
export type PreLesson = {
  slug: string;
  /** Odpowiedzi z pytania o poziom w Cal.com, które prowadzą do tej lekcji. */
  calLevels: string[];
  levelName: string;
  title: string;
  intro: string;
  sections: PreLessonSection[];
  practice: PracticeStep[];
  bringToLesson: string[];
};

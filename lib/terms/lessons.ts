import { site } from "../site";
import type { TermsSection } from "./index";

const { prices, cancelHours } = site;

/** §1–§4: definicje, przebieg lekcji, pakiet i płatności, odwoływanie. */
export const lessonSections: TermsSection[] = [
  {
    title: "Postanowienia ogólne i definicje",
    points: [
      `Regulamin określa zasady indywidualnych lekcji gry na gitarze prowadzonych przez ${site.teacherName} (dalej: „Nauczyciel”) w ${site.cityLocative}, ${site.address.street}.`,
      `Lekcja — ${prices.lessonMinutes} minut zajęć jeden na jeden w zarezerwowanym terminie.`,
      "Pakiet — 4 lekcje w miesiącu kalendarzowym, w stałym terminie co tydzień (ten sam dzień i godzina).",
      "Uczeń — osoba, która korzysta z lekcji. Konsument — Uczeń, a przy Uczniu niepełnoletnim jego rodzic lub opiekun, będący konsumentem w rozumieniu Kodeksu cywilnego.",
      "Rezerwacja lekcji lub pakietu oznacza akceptację regulaminu.",
      `Kontakt w sprawie lekcji, zmian terminów, odstąpienia od umowy i reklamacji: ${site.email}.`,
    ],
  },
  {
    title: "Lekcje",
    points: [
      `Lekcja trwa ${prices.lessonMinutes} minut (pełna godzina zegarowa) i odbywa się stacjonarnie.`,
      "Pierwsza lekcja jest pełną, płatną lekcją: Nauczyciel sprawdza poziom, ustala z Uczniem cele i plan na kolejne tygodnie.",
      "Do ćwiczeń w domu Uczeń potrzebuje własnego instrumentu. Nauczyciel pomaga w jego wyborze.",
      "Spóźnienie Ucznia nie przedłuża lekcji — kończy się ona o zaplanowanej godzinie. Jeśli spóźni się Nauczyciel, oddaje brakujący czas na tej lub kolejnej lekcji.",
      "Po każdej lekcji Uczeń dostaje notatkę i plan ćwiczeń w aplikacji Strummy.",
    ],
  },
  {
    title: "Pakiet i płatności",
    points: [
      `Pojedyncza lekcja kosztuje ${prices.single} zł i jest płatna najpóźniej w dniu lekcji, przed jej rozpoczęciem.`,
      `Pakiet kosztuje ${prices.monthly} zł za miesiąc i jest płatny z góry, przed pierwszą lekcją w danym miesiącu. Stały termin jest zarezerwowany dla Ucznia przez cały czas trwania pakietu.`,
      `Jeśli pakiet zaczyna się w trakcie miesiąca, za ten miesiąc Uczeń płaci ${prices.single} zł za każdą lekcję, która została do jego końca.`,
      `Jeśli stały termin wypada w danym miesiącu 5 razy, piąta lekcja odbywa się tylko na życzenie Ucznia i kosztuje ${prices.single} zł. Bez tego w tym tygodniu lekcji nie ma.`,
      `Formy płatności: ${site.payment}. Płatność nie jest pobierana automatycznie.`,
      "Pakiet przedłuża się na kolejny miesiąc, chyba że Uczeń zrezygnuje z niego wiadomością przed pierwszą lekcją nowego miesiąca. Po rezygnacji stały termin przestaje być zarezerwowany.",
      "Do czasu zapłaty za lekcję lub pakiet Nauczyciel może nie rozpocząć lekcji. Jeśli pakiet na nowy miesiąc nie zostanie opłacony w ciągu 7 dni od jego pierwszej lekcji, stały termin może zostać zwolniony.",
    ],
  },
  {
    title: "Odwoływanie i przekładanie lekcji",
    points: [
      `Lekcję odwołaną przez Ucznia najpóźniej ${cancelHours} godzin przed jej rozpoczęciem przekładamy bez opłat na inny wolny termin.`,
      `Lekcja odwołana później niż ${cancelHours} godzin przed rozpoczęciem przepada i nie podlega zwrotowi.`,
      "Lekcja, na którą Uczeń nie przyszedł bez odwołania, przepada i nie podlega zwrotowi.",
      "Przełożoną lekcję z pakietu odrabia się w ciągu 30 dni od pierwotnego terminu. Jeśli Nauczyciel nie ma w tym czasie wolnego terminu, lekcja nie przepada — odrabiamy ją w pierwszym wolnym terminie. Jeśli Nauczyciel zaproponował w tym czasie co najmniej 2 terminy, a Uczeń nie skorzystał z żadnego, lekcja przepada.",
      "Jeśli lekcję odwoła Nauczyciel albo stały termin wypadnie w dzień ustawowo wolny od pracy, lekcja nie przepada: Nauczyciel proponuje inny termin, a gdy żaden nie pasuje Uczniowi, zwraca pieniądze za tę lekcję.",
    ],
  },
];

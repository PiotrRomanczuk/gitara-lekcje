import { site } from "../site";
import type { TermsSection } from "./index";

const { prices, practiceMinutes, minAge } = site;

/** §5–§10: gwarancja, niepełnoletni, nagrania, odstąpienie, reklamacje, zmiany regulaminu. */
export const rightsSections: TermsSection[] = [
  {
    title: "Gwarancja wyniku",
    points: [
      "Gwarancja dotyczy pełnoletnich Uczniów korzystających z pakietu. Nie obejmuje pojedynczych lekcji i nie oznacza zwrotu pieniędzy.",
      "Wynik po 12 lekcjach z pakietu: Uczeń bez podpowiedzi zagrywa akordy C, G, D, A, E, Am, Em i Dm oraz gra od początku do końca 3 piosenki wybrane wspólnie z Nauczycielem na początku nauki — w równym rytmie i bez zatrzymywania się przy zmianach akordów. Pojedyncze pomyłki nie przekreślają wyniku.",
      "Wynik po 24 lekcjach z pakietu: Uczeń samodzielnie, w ciągu tygodnia, uczy się nowej, prostej piosenki z akordów otwartych, wskazanej przez Nauczyciela, i gra ją na lekcji tak, jak opisano wyżej.",
      "Wynik sprawdzamy na 12. i 24. lekcji, a jego zapis trafia do aplikacji Strummy.",
      `Warunek 1 — ćwiczenia: w każdym tygodniu pakietu Uczeń zapisuje w aplikacji Strummy co najmniej 5 sesji ćwiczeń, każdą trwającą minimum ${practiceMinutes} minut. Tydzień z mniejszą liczbą zapisanych sesji nie spełnia warunku.`,
      "Warunek 2 — ciągłość: Uczeń korzysta z pakietu co miesiąc. Przerwy (choroba, urlop, wyjazd) łącznie do 2 tygodni w każdym kwartale nie przerywają gwarancji, a w tygodniach przerwy nie obowiązuje warunek ćwiczeń. Dłuższa przerwa lub rezygnacja z pakietu kończy gwarancję.",
      "Jeśli przy spełnionych warunkach wynik nie zostanie osiągnięty, Nauczyciel prowadzi kolejne lekcje bezpłatnie, aż do osiągnięcia wyniku, maksymalnie 12 lekcji. W tym czasie warunki ćwiczeń nadal obowiązują, a wynik można sprawdzić na każdej z tych lekcji.",
    ],
  },
  {
    title: "Uczniowie niepełnoletni",
    points: [
      `Lekcje prowadzę dla osób od ${minAge} roku życia.`,
      "Lekcje osoby niepełnoletniej rezerwuje i opłaca rodzic lub opiekun prawny, który akceptuje regulamin w jej imieniu.",
      "Uczeń niepełnoletni może sam przychodzić na lekcje i wracać do domu, jeśli rodzic lub opiekun wyrazi na to zgodę (wystarczy wiadomość). Bez takiej zgody rodzic lub opiekun odpowiada za przyprowadzenie i odbiór Ucznia.",
    ],
  },
  {
    title: "Nagrania i dane osobowe",
    points: [
      "Nauczyciel może nagrywać audio lekcji wyłącznie po to, żeby przygotować notatkę. Dostęp do nagrania ma tylko Nauczyciel, a nagranie jest usuwane zaraz po napisaniu notatki.",
      "Nagrywanie wymaga zgody Ucznia (przy Uczniu niepełnoletnim — rodzica lub opiekuna). Brak zgody nie wpływa na przebieg lekcji.",
      "Zasady przetwarzania danych, także w aplikacji Strummy, opisuje polityka prywatności.",
    ],
  },
  {
    title: "Odstąpienie od umowy",
    points: [
      `Konsument, który zawarł umowę na odległość (np. przez kalendarz rezerwacji na stronie, e-mail lub telefon), może od niej odstąpić bez podawania przyczyny w ciągu 14 dni od jej zawarcia. Wystarczy przed upływem tego terminu wysłać oświadczenie na ${site.email}.`,
      "Nauczyciel rozpoczyna lekcje przed upływem 14 dni od zawarcia umowy tylko na wyraźne żądanie Konsumenta, zgłoszone przy rezerwacji lub w wiadomości.",
      `Jeśli Konsument zgłosił takie żądanie, a potem odstąpi od umowy, płaci za lekcje odbyte do chwili odstąpienia — ${prices.single} zł za każdą lekcję. Resztę Nauczyciel zwraca.`,
      "Prawo odstąpienia nie przysługuje, jeśli Nauczyciel w pełni wykonał usługę (np. przeprowadził wszystkie lekcje z umowy) za wyraźną zgodą Konsumenta, który przed rozpoczęciem lekcji został poinformowany, że po ich przeprowadzeniu utraci prawo odstąpienia od umowy.",
      "Zwrot pieniędzy następuje w ciągu 14 dni od otrzymania oświadczenia, tą samą formą płatności, chyba że Konsument zgodzi się na inną.",
    ],
  },
  {
    title: "Reklamacje",
    points: [
      "Reklamację można zgłosić e-mailem. Warto w niej podać imię i nazwisko, datę lekcji lub miesiąc pakietu, opis problemu i oczekiwany sposób jego rozwiązania.",
      "Nauczyciel odpowiada na reklamację w ciągu 14 dni od jej otrzymania.",
      "Konsument może też skorzystać z bezpłatnej pomocy miejskiego rzecznika konsumentów lub Wojewódzkiego Inspektoratu Inspekcji Handlowej.",
    ],
  },
  {
    title: "Postanowienia końcowe",
    points: [
      "Nauczyciel może zmienić regulamin. Nowa wersja obowiązuje od daty w niej wskazanej i nie dotyczy już opłaconych lekcji ani pakietów. Przy pakiecie zmiana obowiązuje od pierwszego miesiąca, za który Uczeń jeszcze nie zapłacił.",
      "O zmianie regulaminu Nauczyciel informuje Uczniów z pakietem e-mailem co najmniej 7 dni przed jej wejściem w życie.",
      "W sprawach nieuregulowanych stosuje się przepisy prawa polskiego, w tym Kodeksu cywilnego i ustawy o prawach konsumenta. Regulamin nie ogranicza praw, które Konsumentowi przysługują z mocy prawa.",
    ],
  },
];

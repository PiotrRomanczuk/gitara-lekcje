import { site } from "../site";
import { m1Minutes, m2Minutes, TRANSFER_MINUTES } from "./metro";
import type { LocationMeta } from "./types";

const price = `${site.prices.single} zł / ${site.prices.lessonMinutes} min`;
/**
 * Linie metra: pełna tabela czasów z każdej stacji zamiast osobnej strony na stację.
 * Tytuły i H1 zaczynają się od „Nauka gry na gitarze”: Keyword Planner 2026-10-24 pokazał popyt 10–100/mies.
 * na „nauka gry na gitarze {dzielnica}”, a prawie zero na „lekcje gitary {dzielnica}”.
 */
export const lineLocations = {
  "metro-m2": {
    slug: "metro-m2",
    group: "metro",
    name: "Linia metra M2",
    served: [],
    title: "Nauka gry na gitarze Wola, Śródmieście — Rondo ONZ, M2",
    description: `Nauka gry na gitarze z Woli, Śródmieścia i Bemowa: metrem M2 z Ronda Daszyńskiego, Ronda ONZ i Świętokrzyskiej do Szwedzkiej, bez przesiadki. ${price}.`,
    h1: "Nauka gry na gitarze dla Woli i Śródmieścia — M2: Rondo Daszyńskiego, Rondo ONZ, Świętokrzyska",
    lead: "Uczę przy stacji Szwedzka, więc z całej linii M2 dojeżdżasz bez przesiadki: z Woli, Śródmieścia, Powiśla, Pragi i Targówka. Poniżej orientacyjny czas jazdy z każdej stacji.",
    about: [
      "Lekcje prowadzę indywidualnie, dla dorosłych: od zera, po przerwie albo dla osób, które grają i chcą uporządkować technikę. Uczę przy ul. Szwedzkiej, tuż przy wyjściu ze stacji Szwedzka, na linii M2, która łączy Wolę i Śródmieście z Pragą.",
      "Z Woli jedziesz z Ronda Daszyńskiego, z Płockiej, Młynowa, Księcia Janusza albo Ulrychowa. Ze Śródmieścia z Ronda ONZ, ze Świętokrzyskiej albo z Nowego Światu-Uniwersytetu. Wszystkie te stacje leżą na zachód od Szwedzkiej, a po drodze mijasz Centrum Nauki Kopernik, Stadion Narodowy i Dworzec Wileński. Jedziesz w stronę Bródna i wysiadasz na Szwedzkiej, bez przesiadki.",
      "Lekcje są w dni powszednie od 18:30, więc z biura na Woli lub w Śródmieściu możesz wsiąść do metra prosto po pracy. Na Świętokrzyskiej przesiadają się osoby jadące linią M1. Jeśli mieszkasz przy M1, zobacz osobną stronę o dojeździe z M1.",
      `Cena to ${price}, a pakiet 4 lekcji ze stałym terminem kosztuje ${site.prices.monthly} zł miesięcznie. Pierwsza lekcja to rozmowa o tym, co chcesz grać, krótkie sprawdzenie, jak trzymasz gitarę, i pierwsze chwyty. Nie musisz znać nut. Pełny cennik jest na stronie głównej, a termin zarezerwujesz w kalendarzu.`,
    ],
    areas: ["Wola", "Śródmieście", "Bemowo", "Powiśle", "Praga-Południe", "Praga-Północ", "Targówek"],
    route: [
      { title: "Wsiadasz na dowolnej stacji M2", text: "Jedziesz w stronę Szwedzkiej: z zachodu w kierunku Bródna, z Targówka w kierunku centrum." },
      { title: "Wysiadasz na Szwedzkiej", text: `Uczę przy ${site.address.streetLocative}, kilka kroków od wyjścia z metra.` },
    ],
    faq: [
      {
        q: "Czy z Ronda ONZ na lekcję gitary jedzie się bez przesiadki?",
        a: `Tak. Rondo ONZ leży na linii M2, więc jedziesz w stronę Bródna ok. ${m2Minutes("Rondo ONZ")} min i wysiadasz na Szwedzkiej.`,
      },
      {
        q: "Czy lekcje gitary dla dorosłych z Woli to też nauka od zera?",
        a: "Tak. Uczę dorosłych od zera, po przerwie i tych, którzy grają i chcą poprawić technikę. Plan ustalamy na pierwszej lekcji.",
      },
      {
        q: "Ile jedzie się na lekcję gitary z Woli?",
        a: `Z Ronda Daszyńskiego ok. ${m2Minutes("Rondo Daszyńskiego")} min, z Płockiej ok. ${m2Minutes("Płocka")} min, z Bemowa ok. ${m2Minutes("Bemowo")} min, zawsze bez przesiadki.`,
      },
      {
        q: "Ile jedzie się ze Śródmieścia i Powiśla?",
        a: `Ze Świętokrzyskiej ok. ${m2Minutes("Świętokrzyska")} min, z Nowego Światu-Uniwersytetu ok. ${m2Minutes("Nowy Świat-Uniwersytet")} min, z Centrum Nauki Kopernik ok. ${m2Minutes("Centrum Nauki Kopernik")} min.`,
      },
    ],
    line: "M2",
    updated: "2026-11-23",
  },
  "metro-m1": {
    slug: "metro-m1",
    group: "metro",
    name: "Linia metra M1",
    served: [],
    title: "Nauka gry na gitarze Politechnika, Centrum, Żoliborz — M1",
    description: `Nauka gry na gitarze dla Politechniki, Centrum, Dworca Gdańskiego, Muranowa i Żoliborza: M1 do Świętokrzyskiej, przesiadka na M2 do Szwedzkiej. ${price}.`,
    h1: "Nauka gry na gitarze dla linii M1 — przez Świętokrzyską",
    lead: `Z M1 jedziesz do Świętokrzyskiej, przesiadasz się na M2 w stronę Bródna i wysiadasz na Szwedzkiej. Na przesiadkę doliczam ok. ${TRANSFER_MINUTES} min.`,
    areas: ["Ursynów", "Mokotów", "Śródmieście", "Muranów", "Żoliborz", "Bielany"],
    route: [
      { title: "M1 do Świętokrzyskiej", text: "Z Ursynowa i Mokotowa jedziesz w stronę Młocin, z Bielan i Żoliborza w stronę Kabat." },
      { title: "Przesiadka na M2", text: "Na Świętokrzyskiej przechodzisz na peron M2 i jedziesz w stronę Bródna." },
      { title: "Szwedzka", text: `Po ok. ${m2Minutes("Świętokrzyska")} min wysiadasz na Szwedzkiej, sala jest kilka kroków od wyjścia.` },
    ],
    faq: [
      {
        q: "Jak dojechać na lekcję gitary z Politechniki i Centrum?",
        a: `Z Centrum ok. ${m1Minutes("Centrum")} min, z Politechniki ok. ${m1Minutes("Politechnika")} min. Jedziesz M1 w stronę Młocin do Świętokrzyskiej, przesiadasz się na M2 w stronę Bródna i wysiadasz na Szwedzkiej.`,
      },
      {
        q: "Gdzie się przesiąść z M1 na M2 po drodze na lekcję gitary?",
        a: `Na stacji Świętokrzyska, gdzie M1 krzyżuje się z M2. Na przesiadkę doliczam ok. ${TRANSFER_MINUTES} min, a po niej jedziesz M2 w stronę Bródna ok. ${m2Minutes("Świętokrzyska")} min do Szwedzkiej.`,
      },
      {
        q: "Ile jedzie się z Dworca Gdańskiego, Muranowa i Żoliborza?",
        a: `Z Dworca Gdańskiego, czyli z Muranowa i części Żoliborza, ok. ${m1Minutes("Dworzec Gdański")} min, z Placu Wilsona ok. ${m1Minutes("Plac Wilsona")} min. Z obu stacji jedziesz M1 w stronę Kabat do Świętokrzyskiej, potem przesiadka na M2.`,
      },
      {
        q: "Ile jedzie się na lekcję gitary z Ursynowa?",
        a: `Z Kabat ok. ${m1Minutes("Kabaty")} min, z Ursynowa ok. ${m1Minutes("Ursynów")} min, z Wilanowskiej ok. ${m1Minutes("Wilanowska")} min, z jedną przesiadką na Świętokrzyskiej.`,
      },
      {
        q: "A z Żoliborza i Bielan?",
        a: `Z Placu Wilsona ok. ${m1Minutes("Plac Wilsona")} min, z Młocin ok. ${m1Minutes("Młociny")} min. Lekcje są od 18:30, więc da się dojechać po pracy.`,
      },
    ],
    line: "M1",
    updated: "2026-12-07",
  },
} satisfies Record<string, LocationMeta>;

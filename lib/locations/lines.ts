import { site } from "../site";
import { m1Minutes, m2Minutes, TRANSFER_MINUTES } from "./metro";
import type { LocationMeta } from "./types";

const price = `${site.prices.single} zł / ${site.prices.lessonMinutes} min`;
/**
 * Tytuły i H1 zaczynają się od „Nauka gry na gitarze”: Keyword Planner 2026-10-24 pokazał popyt 10–100/mies.
 * na „nauka gry na gitarze {dzielnica}”, a prawie zero na „lekcje gitary {dzielnica}”.
 */
const UPDATED = "2026-10-24";

/** Linie metra: pełna tabela czasów z każdej stacji zamiast osobnej strony na stację. */
export const lineLocations = {
  "metro-m2": {
    slug: "metro-m2",
    group: "metro",
    name: "Linia metra M2",
    served: [],
    title: "Nauka gry na gitarze przy M2 — Wola, Bemowo, centrum",
    description: `Nauka gry na gitarze przy stacji Szwedzka: z całej linii M2, od Bemowa po Bródno, bez przesiadki. Czas dojazdu z każdej stacji, ${price}.`,
    h1: "Nauka gry na gitarze przy linii M2 — dojazd z każdej stacji",
    lead: "Uczę przy stacji Szwedzka, więc z całej linii M2 dojeżdżasz bez przesiadki: z Woli, Śródmieścia, Powiśla, Pragi i Targówka. Poniżej orientacyjny czas jazdy z każdej stacji.",
    areas: ["Bemowo", "Wola", "Śródmieście", "Powiśle", "Praga-Południe", "Praga-Północ", "Targówek"],
    route: [
      { title: "Wsiadasz na dowolnej stacji M2", text: "Jedziesz w stronę Szwedzkiej: z zachodu w kierunku Bródna, z Targówka w kierunku centrum." },
      { title: "Wysiadasz na Szwedzkiej", text: `Sala jest przy ${site.address.street}, kilka kroków od wyjścia z metra.` },
    ],
    faq: [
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
    updated: UPDATED,
  },
  "metro-m1": {
    slug: "metro-m1",
    group: "metro",
    name: "Linia metra M1",
    served: [],
    title: "Nauka gry na gitarze Mokotów, Ursynów, Żoliborz — M1",
    description: `Nauka gry na gitarze dla Ursynowa, Mokotowa, Żoliborza i Bielan: M1 do Świętokrzyskiej, przesiadka na M2 do Szwedzkiej. Czas z każdej stacji, ${price}.`,
    h1: "Nauka gry na gitarze dla linii M1 — przez Świętokrzyską",
    lead: `Z M1 jedziesz do Świętokrzyskiej, przesiadasz się na M2 w stronę Bródna i po pięciu stacjach wysiadasz na Szwedzkiej. Na przesiadkę doliczam ok. ${TRANSFER_MINUTES} min.`,
    areas: ["Ursynów", "Mokotów", "Śródmieście", "Muranów", "Żoliborz", "Bielany"],
    route: [
      { title: "M1 do Świętokrzyskiej", text: "Z Ursynowa i Mokotowa jedziesz w stronę Młocin, z Bielan i Żoliborza w stronę Kabat." },
      { title: "Przesiadka na M2", text: "Na Świętokrzyskiej przechodzisz na peron M2 i jedziesz w stronę Bródna." },
      { title: "Szwedzka", text: `Po ok. ${m2Minutes("Świętokrzyska")} min wysiadasz na Szwedzkiej, sala jest kilka kroków od wyjścia.` },
    ],
    faq: [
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
    updated: UPDATED,
  },
} satisfies Record<string, LocationMeta>;

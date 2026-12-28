import { site } from "../site";
import { m2Minutes } from "./metro";
import type { LocationMeta } from "./types";

const price = `${site.prices.single} zł / ${site.prices.lessonMinutes} min`;
/**
 * Tytuły i H1 zaczynają się od „Nauka gry na gitarze”: Keyword Planner 2026-10-24 pokazał popyt 10–100/mies.
 * na „nauka gry na gitarze {dzielnica}”, a prawie zero na „lekcje gitary {dzielnica}”.
 */
const UPDATED = "2026-11-09";
const fromWilenski = m2Minutes("Dworzec Wileński");

/** Dalsze dzielnice prawego brzegu i miejscowości za granicą Warszawy. */
export const outskirtLocations = {
  "wawer-rembertow-wesola": {
    slug: "wawer-rembertow-wesola",
    group: "prawy-brzeg",
    name: "Wawer, Rembertów, Wesoła",
    served: ["Wawer", "Rembertów", "Wesoła"],
    title: "Nauka gry na gitarze Wawer, Wesoła, Rembertów",
    description: `Nauka gry na gitarze dla Wawra, Rembertowa i Wesołej: pociągiem do Warszawy Wschodniej, tramwajem do Dworca Wileńskiego i jedna stacja M2. ${price}.`,
    h1: "Nauka gry na gitarze dla Wawra, Wesołej i Rembertowa",
    lead: "To najdalsze dzielnice prawego brzegu, więc dojazd zajmie więcej niż z Targówka. Najprościej jechać pociągiem do Warszawy Wschodniej, a dalej przez Dworzec Wileński na Szwedzką.",
    areas: ["Anin", "Międzylesie", "Radość", "Falenica", "Marysin Wawerski", "Rembertów", "Wesoła", "Stara Miłosna"],
    route: [
      {
        title: "Pociąg do Warszawy Wschodniej",
        text: "Z Wawra pociągi jadą linią otwocką, z Rembertowa i Wesołej linią w stronę Mińska Mazowieckiego. Obie kończą się lub zatrzymują na Warszawie Wschodniej.",
      },
      {
        title: "Tramwaj do Dworca Wileńskiego",
        text: "Spod Warszawy Wschodniej tramwaje jeżdżą ulicą Targową do Dworca Wileńskiego. To kilka przystanków.",
      },
      { title: "Jedna stacja M2", text: `Z Dworca Wileńskiego ok. ${fromWilenski} min metrem w stronę Bródna, do Szwedzkiej.` },
    ],
    faq: [
      {
        q: "Czy opłaca się dojeżdżać z Wawra na lekcje gitary na Pragę-Północ?",
        a: "Jeśli i tak jeździsz do pracy przez Warszawę Wschodnią, Szwedzka jest po drodze, kilka minut dalej. Jeśli pracujesz w Wawrze, policz dojazd przed pierwszą lekcją: to jedna lekcja w tygodniu, więc dojazd powinien być dla Ciebie do zaakceptowania na stałe.",
      },
    ],
    updated: UPDATED,
  },
  marki: {
    slug: "marki",
    group: "okolice",
    name: "Marki",
    served: ["Marki"],
    title: "Nauka gry na gitarze Marki — dojazd metrem M2",
    description: `Nauka gry na gitarze dla mieszkańców Marek: autobusem na Targówek, potem kilka minut metrem M2 do Szwedzkiej. Dla dorosłych od zera, ${price}.`,
    h1: "Nauka gry na gitarze dla Marek",
    lead: "Marki graniczą z Targówkiem, więc do metra M2 masz bliżej niż do centrum. Autobusem dojedziesz do jednej ze stacji na Targówku, a dalej kilka minut metrem do Szwedzkiej.",
    areas: ["Marki", "Pustelnik", "Struga"],
    route: [
      {
        title: "Autobus w stronę Targówka",
        text: "Z Marek kursują autobusy w stronę Targówka i Bródna. Wysiądź przy najbliższej stacji M2. Którą wybrać, zależy od tego, gdzie w Markach mieszkasz, więc sprawdź trasę w aplikacji.",
      },
      {
        title: "Metro M2 do Szwedzkiej",
        text: `Ze stacji na Targówku ok. ${m2Minutes("Targówek Mieszkaniowy")}–${m2Minutes("Zacisze")} min, z Bródna ok. ${m2Minutes("Bródno")} min.`,
      },
      {
        title: "Samochodem",
        text: "Z Marek jedziesz Radzymińską w stronę Pragi-Północ. O parkowanie przy sali zapytaj przy rezerwacji.",
      },
    ],
    faq: [
      {
        q: "Ile jedzie się z Marek na lekcję gitary?",
        a: `To zależy od części Marek i pory dnia. Najwięcej czasu zajmuje autobus do metra, sama jazda M2 z Targówka to ${m2Minutes("Targówek Mieszkaniowy")}–${m2Minutes("Zacisze")} min. Sprawdź swoją trasę w aplikacji z rozkładem przed pierwszą lekcją.`,
      },
    ],
    updated: UPDATED,
  },
  zabki: {
    slug: "zabki",
    group: "okolice",
    name: "Ząbki",
    served: ["Ząbki"],
    title: "Nauka gry na gitarze Ząbki — pociąg i metro M2",
    description: `Nauka gry na gitarze dla Ząbek: pociągiem KM do Warszawy Wileńskiej, potem jedna stacja metra M2 do Szwedzkiej. Lekcje dla dorosłych, ${price}.`,
    h1: "Nauka gry na gitarze dla Ząbek",
    lead: "Z Ząbek jest wygodnie: pociągi Kolei Mazowieckich ze stacji Ząbki dojeżdżają do Warszawy Wileńskiej, a ta jest przy stacji metra Dworzec Wileński. Stamtąd jedna stacja M2 do Szwedzkiej.",
    areas: ["Ząbki", "Drewnica"],
    route: [
      {
        title: "Pociąg KM do Warszawy Wileńskiej",
        text: "Wsiadasz na stacji Ząbki. Część pociągów kończy bieg na Warszawie Wileńskiej, część jedzie przez Warszawę Wschodnią, więc wybierz te do Wileńskiej.",
      },
      { title: "Jedna stacja M2", text: `Z Dworca Wileńskiego ok. ${fromWilenski} min metrem w stronę Bródna.` },
      { title: "Szwedzka", text: `Sala jest przy ${site.address.streetLocative}, kilka kroków od wyjścia z metra.` },
    ],
    faq: [
      {
        q: "Z Ząbek lepiej pociągiem czy autobusem?",
        a: "Pociągiem, jeśli mieszkasz blisko stacji Ząbki: dojeżdżasz do Warszawy Wileńskiej i jedziesz jedną stację M2. Z części Ząbek przy granicy z Zaciszem bywa szybciej autobusem do metra Zacisze lub Bródno. Porównaj obie trasy w aplikacji.",
      },
    ],
    updated: UPDATED,
  },
  zielonka: {
    slug: "zielonka",
    group: "okolice",
    name: "Zielonka, Kobyłka, Wołomin",
    served: ["Zielonka", "Kobyłka", "Wołomin"],
    title: "Nauka gry na gitarze Kobyłka, Wołomin, Zielonka",
    description: `Nauka gry na gitarze dla Zielonki, Kobyłki i Wołomina: pociągiem KM do Warszawy Wileńskiej, potem jedna stacja metra M2 do Szwedzkiej. ${price}.`,
    h1: "Nauka gry na gitarze dla Kobyłki, Wołomina i Zielonki",
    lead: "Zielonka, Kobyłka i Wołomin leżą na tej samej linii kolejowej co Ząbki. Pociągiem dojeżdżasz do Warszawy Wileńskiej, a stamtąd jedna stacja metra M2 do Szwedzkiej.",
    areas: ["Zielonka", "Kobyłka", "Wołomin"],
    route: [
      {
        title: "Pociąg KM do Warszawy Wileńskiej",
        text: "Wybierz kurs kończący się na Warszawie Wileńskiej, a nie jadący przez Warszawę Wschodnią. Czas jazdy zależy od stacji, z której wsiadasz.",
      },
      { title: "Jedna stacja M2", text: `Z Dworca Wileńskiego ok. ${fromWilenski} min metrem w stronę Bródna.` },
      { title: "Szwedzka", text: `Sala jest przy ${site.address.streetLocative}, kilka kroków od wyjścia z metra.` },
    ],
    faq: [
      {
        q: "Czy lekcję da się połączyć z powrotem z pracy w Warszawie?",
        a: "Tak, jeśli wracasz pociągiem z Wileńskiej. Lekcje są od 18:30: jedziesz jedną stację M2 na Szwedzką, a po lekcji wracasz tą samą drogą na pociąg. Sprawdź tylko w rozkładzie, który kurs złapiesz po zajęciach.",
      },
    ],
    updated: UPDATED,
  },
} satisfies Record<string, LocationMeta>;

import { site } from "../site";
import { m2Minutes } from "./metro";
import type { LocationMeta } from "./types";

const price = `${site.prices.single} zł / ${site.prices.lessonMinutes} min`;
/**
 * Tytuły i H1 zaczynają się od „Nauka gry na gitarze”: Keyword Planner 2026-10-24 pokazał popyt 10–100/mies.
 * na „nauka gry na gitarze {dzielnica}”, a prawie zero na „lekcje gitary {dzielnica}”.
 */
const UPDATED = "2026-11-09";

/** Dzielnice prawego brzegu Wisły (Praga-Północ ma stronę główną). */
export const districtLocations = {
  targowek: {
    slug: "targowek",
    group: "prawy-brzeg",
    name: "Targówek, Bródno, Zacisze",
    served: ["Targówek", "Bródno", "Zacisze"],
    title: "Nauka gry na gitarze Targówek, Bródno, Zacisze — M2",
    description: `Nauka gry na gitarze dla dorosłych z Targówka, Bródna i Zacisza: metrem M2 do Szwedzkiej w ${m2Minutes("Targówek Mieszkaniowy")}–${m2Minutes("Bródno")} min. ${price}, od 18:30.`,
    h1: "Nauka gry na gitarze dla dorosłych, Targówek, Bródno, Zacisze",
    lead: "Mieszkasz na Targówku, Bródnie albo Zaciszu i szukasz nauki gry na gitarze po pracy? Uczę przy stacji Szwedzka, na tej samej linii M2, którą i tak jeździsz do centrum. Z każdej stacji na Targówku dojeżdżasz bez przesiadki.",
    about: [
      "Lekcje prowadzę indywidualnie, dla dorosłych: od zera, po latach przerwy albo dla osób, które grają i chcą uporządkować technikę. Uczę przy ul. Szwedzkiej, tuż przy wyjściu ze stacji Szwedzka, więc po pracy nie szukasz miejsca ani nie przesiadasz się z linii na linię.",
      "Stacje M2 na wschód od Szwedzkiej to po kolei: Targówek Mieszkaniowy, Trocka, Zacisze, Kondratowicza i Bródno, na którym linia się kończy. Z każdej z nich jedziesz w stronę centrum, a Szwedzka jest pierwszą stacją za Targówkiem Mieszkaniowym. Jeśli wracasz z centrum, wysiadasz na Szwedzkiej, grasz lekcję i jedziesz dalej tą samą linią.",
      "Z osiedli bez stacji, takich jak Targówek Fabryczny, Elsnerów czy Utrata, najpierw dojedziesz autobusem do najbliższej stacji M2. Konkretną linię sprawdź w aplikacji z rozkładem, bo zależy od ulicy, z której ruszasz.",
      `Lekcje odbywają się w dni powszednie od 18:30, więc pasują do pracy na etacie. Cena to ${price}, a pakiet 4 lekcji ze stałym terminem kosztuje ${site.prices.monthly} zł miesięcznie. Pierwsza lekcja to rozmowa o tym, co chcesz grać, krótkie sprawdzenie, jak trzymasz gitarę, i pierwsze chwyty. Nie musisz znać nut. Pełny cennik jest na stronie głównej, a termin zarezerwujesz w kalendarzu.`,
    ],
    areas: ["Targówek Mieszkaniowy", "Bródno", "Zacisze", "Elsnerów", "Targówek Fabryczny", "Utrata"],
    route: [
      {
        title: "Metro M2 w stronę centrum",
        text: `Z Bródna ok. ${m2Minutes("Bródno")} min, z Kondratowicza ok. ${m2Minutes("Kondratowicza")}, z Zacisza ok. ${m2Minutes("Zacisze")}, z Trockiej ok. ${m2Minutes("Trocka")}, a z Targówka Mieszkaniowego to sąsiednia stacja.`,
      },
      {
        title: "Wysiadasz na Szwedzkiej",
        text: `Uczę przy ${site.address.streetLocative}, kilka kroków od wyjścia z metra.`,
      },
      {
        title: "Z Targówka Fabrycznego i Elsnerowa",
        text: "Najpierw autobusem do najbliższej stacji M2. Konkretną linię sprawdź w aplikacji z rozkładem, bo zależy od ulicy, z której ruszasz.",
      },
    ],
    faq: [
      {
        q: "Ile jedzie się z Bródna na lekcję gitary?",
        a: `Ok. ${m2Minutes("Bródno")} minut metrem M2 ze stacji Bródno, bez przesiadki. Z Kondratowicza ok. ${m2Minutes("Kondratowicza")} min, z Zacisza ok. ${m2Minutes("Zacisze")} min.`,
      },
      {
        q: "Czy zdążę na lekcję, wracając z pracy na Targówek?",
        a: "Tak. Lekcje są w dni powszednie od 18:30, a Szwedzka leży na linii, którą i tak wracasz z centrum. Wysiadasz kilka stacji wcześniej, grasz lekcję i po kilku minutach jesteś w domu.",
      },
      {
        q: "Czy lekcje gitary dla dorosłych na Targówku są też dla początkujących?",
        a: "Tak. Uczę dorosłych od zera, ale też osoby wracające do gitary po latach. Plan lekcji ustalamy na pierwszym spotkaniu, a ćwiczenia układam tak, żeby mieściły się w Twoim grafiku.",
      },
      {
        q: "Jak zapisać się na lekcje gitary z Zacisza i Bródna?",
        a: "Wybierz wolny termin w kalendarzu rezerwacji na stronie głównej. Cennik jest tuż obok, więc przed pierwszą lekcją wiesz, ile zapłacisz.",
      },
    ],
    updated: "2026-11-23",
  },
  bialoleka: {
    slug: "bialoleka",
    group: "prawy-brzeg",
    name: "Białołęka",
    served: ["Białołęka"],
    title: "Nauka gry na gitarze Białołęka, Tarchomin — M2",
    description: `Nauka gry na gitarze dla mieszkańców Białołęki: autobusem do metra Bródno, potem ok. ${m2Minutes("Bródno")} min M2 do Szwedzkiej. Lekcje dla dorosłych, ${price}.`,
    h1: "Nauka gry na gitarze dla Białołęki — Tarchomin, Nowodwory, Żerań",
    lead: `Na Tarchominie i w reszcie Białołęki nie ma metra. Z Tarchomina dojeżdżasz autobusem do stacji Bródno lub Kondratowicza, a stamtąd metrem M2 do Szwedzkiej bez przesiadki, ${m2Minutes("Kondratowicza")}–${m2Minutes("Bródno")} minut. Na Targówku metro jest na miejscu: wsiadasz na swojej stacji i jedziesz tą samą linią.`,
    areas: ["Tarchomin", "Nowodwory", "Żerań", "Choszczówka", "Białołęka Dworska", "Henryków", "Grodzisk"],
    route: [
      {
        title: "Autobus do metra Bródno lub Kondratowicza",
        text: "Z większości osiedli Białołęki dojedziesz autobusem do stacji M2 na Bródnie. Najszybszą linię sprawdź w aplikacji z rozkładem, bo zależy od osiedla i pory dnia.",
      },
      {
        title: "Metro M2 do Szwedzkiej",
        text: `Z Bródna ok. ${m2Minutes("Bródno")} min, z Kondratowicza ok. ${m2Minutes("Kondratowicza")} min, bez przesiadki.`,
      },
      { title: "Kilka kroków do sali", text: `${site.address.street}, tuż przy wyjściu z metra Szwedzka.` },
    ],
    faq: [
      {
        q: "Czy z Tarchomina opłaca się dojeżdżać na lekcje gitary na Pragę?",
        a: `Większość czasu zajmuje autobus do metra, sama jazda M2 z Bródna to ok. ${m2Minutes("Bródno")} min. Przed pierwszą lekcją sprawdź swoją trasę w aplikacji. Jeśli wieczorny dojazd jest za długi, zajrzyj do kalendarza rezerwacji, czy są wolne terminy w weekend.`,
      },
      {
        q: "Z Żerania jest bliżej do Bródna czy do Dworca Wileńskiego?",
        a: "To zależy od części Żerania. Obie stacje są na linii M2: z Bródna jedziesz w stronę centrum, z Dworca Wileńskiego jedną stację w stronę Bródna. Wybierz tę, do której masz krótszy dojazd autobusem lub tramwajem.",
      },
    ],
    updated: "2026-12-07",
  },
  "praga-poludnie": {
    slug: "praga-poludnie",
    group: "prawy-brzeg",
    name: "Praga-Południe",
    served: ["Praga-Południe"],
    title: "Nauka gry na gitarze Praga-Południe — metro M2",
    description: `Nauka gry na gitarze z Grochowa, Saskiej Kępy i Gocławia: ze Stadionu Narodowego ok. ${m2Minutes("Stadion Narodowy")} min metrem M2 do Szwedzkiej. Lekcje dla dorosłych, ${price}.`,
    h1: "Nauka gry na gitarze dla Pragi-Południe — Grochów, Saska Kępa, Gocław",
    lead: `Z Pragi-Południe najbliżej do stacji Stadion Narodowy i Dworzec Wileński. Stadion Narodowy to dwie stacje M2 od Szwedzkiej (ok. ${m2Minutes("Stadion Narodowy")} min).`,
    areas: ["Kamionek", "Saska Kępa", "Grochów", "Gocław", "Witolin", "Przyczółek Grochowski"],
    route: [
      {
        title: "Do metra Stadion Narodowy lub Dworzec Wileński",
        text: "Z Kamionka i Saskiej Kępy najbliżej do Stadionu Narodowego. Z Grochowa i Gocławia dojedziesz tramwajem lub autobusem do jednej z tych dwóch stacji. Linię sprawdź w aplikacji z rozkładem.",
      },
      {
        title: "Metro M2 w stronę Bródna",
        text: `Ze Stadionu Narodowego ok. ${m2Minutes("Stadion Narodowy")} min, z Dworca Wileńskiego ok. ${m2Minutes("Dworzec Wileński")} min.`,
      },
      { title: "Wysiadasz na Szwedzkiej", text: `Sala jest przy ${site.address.streetLocative}, kilka kroków od wyjścia.` },
    ],
    faq: [
      {
        q: "Jak dojechać na lekcję gitary z Saskiej Kępy?",
        a: `Do stacji Stadion Narodowy, a stamtąd dwie stacje metrem M2 w stronę Bródna, ok. ${m2Minutes("Stadion Narodowy")} min jazdy.`,
      },
      {
        q: "A z Gocławia?",
        a: "Gocław nie ma metra, więc najpierw autobus lub tramwaj do Stadionu Narodowego albo Dworca Wileńskiego, potem krótki odcinek M2. Czas zależy od pory dnia, dlatego przed pierwszą lekcją sprawdź trasę w aplikacji.",
      },
    ],
    updated: UPDATED,
  },
} satisfies Record<string, LocationMeta>;

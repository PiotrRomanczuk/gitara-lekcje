import { site } from "../site";
import { m2Minutes } from "./metro";
import type { LocationMeta } from "./types";

const price = `${site.prices.single} zł / ${site.prices.lessonMinutes} min`;
/**
 * Tytuły i H1 zaczynają się od „Nauka gry na gitarze”: Keyword Planner 2026-10-24 pokazał popyt 10–100/mies.
 * na „nauka gry na gitarze {dzielnica}”, a prawie zero na „lekcje gitary {dzielnica}”.
 */
const UPDATED = "2026-10-24";

/** Dzielnice prawego brzegu Wisły (Praga-Północ ma stronę główną). */
export const districtLocations = {
  targowek: {
    slug: "targowek",
    group: "prawy-brzeg",
    name: "Targówek, Bródno, Zacisze",
    served: ["Targówek", "Bródno"],
    title: "Nauka gry na gitarze Targówek, Bródno — metro M2",
    description: `Nauka gry na gitarze z Targówka, Bródna i Zacisza: metrem M2 do Szwedzkiej w ${m2Minutes("Targówek Mieszkaniowy")}–${m2Minutes("Bródno")} min, bez przesiadek. ${price}, lekcje od 18:30.`,
    h1: "Nauka gry na gitarze dla Targówka, Bródna i Zacisza",
    lead: "Uczę przy stacji Szwedzka, czyli na tej samej linii M2, którą jeździsz z Targówka do centrum. Z każdej stacji na Targówku dojeżdżasz bez przesiadki, więc lekcja po pracy nie wymaga planowania.",
    areas: ["Targówek Mieszkaniowy", "Bródno", "Zacisze", "Elsnerów", "Targówek Fabryczny", "Utrata"],
    route: [
      {
        title: "Metro M2 w stronę centrum",
        text: `Z Bródna ok. ${m2Minutes("Bródno")} min, z Kondratowicza ok. ${m2Minutes("Kondratowicza")}, z Zacisza ok. ${m2Minutes("Zacisze")}, z Trockiej ok. ${m2Minutes("Trocka")}, a z Targówka Mieszkaniowego to sąsiednia stacja.`,
      },
      {
        title: "Wysiadasz na Szwedzkiej",
        text: `Sala jest przy ${site.address.street}, kilka kroków od wyjścia z metra.`,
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
    ],
    updated: UPDATED,
  },
  bialoleka: {
    slug: "bialoleka",
    group: "prawy-brzeg",
    name: "Białołęka",
    served: ["Białołęka"],
    title: "Nauka gry na gitarze Białołęka, Tarchomin — M2",
    description: `Nauka gry na gitarze dla mieszkańców Białołęki: autobusem do metra Bródno, potem ok. ${m2Minutes("Bródno")} min M2 do Szwedzkiej. Lekcje dla dorosłych, ${price}.`,
    h1: "Nauka gry na gitarze dla Białołęki — Tarchomin, Nowodwory, Żerań",
    lead: `Na Białołęce nie ma metra, ale do linii M2 jest blisko: najbliższe stacje to Bródno i Kondratowicza. Stamtąd do Szwedzkiej jedziesz ${m2Minutes("Kondratowicza")}–${m2Minutes("Bródno")} minut bez przesiadki.`,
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
    updated: UPDATED,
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
      { title: "Wysiadasz na Szwedzkiej", text: `Sala jest przy ${site.address.street}, kilka kroków od wyjścia.` },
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

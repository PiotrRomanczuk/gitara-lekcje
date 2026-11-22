import { site } from "../site";
import type { LocationMeta } from "./types";

const price = `${site.prices.single} zł / ${site.prices.lessonMinutes} min`;

/**
 * Praga-Północ to dzielnica, w której uczę, więc strona nie opisuje trasy z daleka, tylko całe „na miejscu”:
 * stacja Szwedzka, sąsiednie stacje i to, jak wygląda lekcja. Bez metrów i minut — nie mamy ich zweryfikowanych.
 * Fraza z GSC: „nauka gry na gitarze praga północ” i warianty, 91 wyświetleń do 2026-11-21. Ponad połowę zbierała
 * strona dla młodzieży (dziś 308), a strona główna ich nie przejęła — stąd osobna strona dla dorosłych.
 */
export const pragaPolnocLocation = {
  slug: "praga-polnoc",
  group: "prawy-brzeg",
  name: "Praga-Północ",
  served: ["Praga-Północ"],
  title: "Nauka gry na gitarze Praga-Północ — dla dorosłych, M2",
  description: `Nauka gry na gitarze dla dorosłych na Pradze-Północ: lekcje indywidualne przy metrze M2 Szwedzka, od 18:30. ${price}, od zera lub po przerwie.`,
  h1: "Nauka gry na gitarze dla dorosłych, Praga-Północ",
  lead: "Mieszkasz albo pracujesz na Pradze-Północ i szukasz nauki gry na gitarze blisko domu? Uczę przy stacji metra Szwedzka, więc na lekcję możesz przyjść pieszo albo dojechać jedną stacją M2.",
  about: [
    `Lekcje prowadzę indywidualnie, dla dorosłych, od zera albo po latach przerwy. Uczę przy ul. Szwedzkiej, tuż przy wyjściu ze stacji Szwedzka, więc po pracy nie tracisz czasu na szukanie miejsca ani na przesiadki.`,
    "Na Pradze-Północ największą różnicę robi to, że metro M2 stoi pod ręką. Na zachód od Szwedzkiej jest Dworzec Wileński, czyli jedna stacja, a na wschód Targówek Mieszkaniowy, też jedna stacja. Jeśli mieszkasz w okolicach Dworca Wileńskiego, na Starej Pradze, Nowej Pradze, Szmulowiźnie albo Pelcowiźnie, na lekcję dotrzesz pieszo, autobusem, tramwajem albo metrem, zależnie od tego, jak Ci wygodnie. Dokładną trasę sprawdź w aplikacji z rozkładem, bo zależy od ulicy, z której ruszasz.",
    "Pierwsza lekcja to rozmowa o tym, co chcesz grać, krótkie sprawdzenie, jak trzymasz gitarę, i pierwsze chwyty. Nie musisz znać nut. Zaczynamy od tego, co naprawdę chcesz zagrać, a plan ćwiczeń układam tak, żeby mieścił się w Twoim grafiku.",
    `Lekcje odbywają się w dni powszednie od 18:30, więc pasują do pracy na etacie. Cena to ${price}, a pakiet 4 lekcji ze stałym terminem kosztuje ${site.prices.monthly} zł miesięcznie. Pełny cennik i warunki gwarancji znajdziesz na stronie głównej, a termin pierwszej lekcji zarezerwujesz w kalendarzu.`,
  ],
  areas: ["Stara Praga", "Nowa Praga", "Szmulowizna", "Pelcowizna", "okolice Dworca Wileńskiego"],
  route: [
    {
      title: "Pieszo lub komunikacją miejską",
      text: "Z okolic Dworca Wileńskiego i ze Starej Pragi to krótki dojazd. Z dalszych osiedli Pragi-Północ dojedziesz autobusem lub tramwajem do stacji M2. Linię sprawdź w aplikacji z rozkładem.",
    },
    {
      title: "Metro M2 do Szwedzkiej",
      text: "Dworzec Wileński to jedna stacja na zachód od Szwedzkiej, Targówek Mieszkaniowy jedna stacja na wschód. Jedziesz bez przesiadki.",
    },
    { title: "Kilka kroków od metra", text: `${site.address.street}, przy wyjściu z metra Szwedzka.` },
  ],
  faq: [
    {
      q: "Czy lekcje gitary na Pradze-Północ są tylko dla początkujących?",
      a: "Nie. Uczę dorosłych od zera, ale też osoby, które wracają do gitary po latach albo grają i chcą uporządkować technikę. Plan lekcji ustalamy na pierwszym spotkaniu.",
    },
    {
      q: "Czy muszę mieć własną gitarę, żeby zacząć lekcje na Pradze-Północ?",
      a: "Do ćwiczeń w domu potrzebny jest własny instrument. Jeśli dopiero go wybierasz, podpowiem, jaką gitarę akustyczną lub elektryczną kupić w Twoim budżecie.",
    },
    {
      q: "Jak zapisać się na lekcje gitary na Pradze-Północ?",
      a: "Wybierz wolny termin w kalendarzu rezerwacji na stronie głównej. Cennik i warunki znajdziesz tam obok, więc przed pierwszą lekcją wiesz, ile zapłacisz.",
    },
  ],
  updated: "2026-11-22",
} satisfies LocationMeta;

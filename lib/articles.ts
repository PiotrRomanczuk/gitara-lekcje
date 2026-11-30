/**
 * Rejestr artykułów poradnika — jedno źródło dla stron, listy /poradnik, sitemap i linków wewnętrznych.
 * Frazy docelowe: docs/2026-10-02-analiza-fraz-i-domen.md i docs/2026-10-03-tematy-poradnika-dorosli.md.
 */
import { site } from "./site";

export type ArticleImage = { src: string; alt: string };

export type ArticleMeta = {
  slug: string;
  title: string;
  /** <title> w Google (≤ 60 znaków, bez dopisku z nazwiskiem), gdy `title` + „| Piotr Romańczuk” się nie mieści. H1 zostaje `title`. */
  seoTitle?: string;
  description: string;
  updated: string;
  readMinutes: number;
  image: ArticleImage;
};

const img = (file: string, alt: string): ArticleImage => ({ src: `/images/${file}.jpg`, alt });

export const ARTICLES = {
  prices: {
    slug: "ile-kosztuja-lekcje-gitary",
    title: "Ile kosztują lekcje gitary w Warszawie?",
    seoTitle: `Ile kosztuje lekcja gitary w Warszawie? ${site.prices.single} zł za ${site.prices.lessonMinutes} min`,
    description: `Lekcja gitary w Warszawie kosztuje zwykle 50–150 zł za godzinę, u mnie ${site.prices.single} zł. Porównanie cen nauczycieli i kursów online oraz na co patrzeć poza stawką.`,
    updated: "2026-11-16",
    readMinutes: 4,
    image: img("gitara-les-paul", "Gitara elektryczna typu Les Paul w kolorze miodowym"),
  },
  duration: {
    slug: "ile-trwa-nauka-gry-na-gitarze",
    title: "Ile trwa nauka gry na gitarze? Realny plan krok po kroku",
    seoTitle: "Ile trwa nauka gry na gitarze? Plan krok po kroku",
    description:
      "Ile trwa nauka gry na gitarze od zera: pierwsza piosenka, chwyty barré, granie ze słuchu. Orientacyjny plan na rok i co naprawdę przyspiesza postępy.",
    updated: "2026-11-24",
    readMinutes: 6,
    image: img("glowka-gitary-strojenie", "Dłoń stroi gitarę akustyczną przy główce gryfu"),
  },
  adults: {
    slug: "nauka-gry-na-gitarze-dla-doroslych",
    title: "Nauka gry na gitarze dla dorosłych — czy po 30, 40 i 50 warto zaczynać?",
    seoTitle: "Nauka gry na gitarze dla dorosłych: po 30, 40 i 50",
    description:
      "Czy w wieku 30, 40 albo 50 lat można nauczyć się grać na gitarze? Przewagi dorosłych, typowe trudności i plan na pierwszy miesiąc nauki.",
    updated: "2026-11-16",
    readMinutes: 6,
    image: img("gitara-akustyczna-dorosly", "Dorosły mężczyzna gra na gitarze akustycznej"),
  },
  firstGuitar: {
    slug: "jaka-gitara-na-poczatek",
    title: "Jaka gitara na początek dla dorosłego? Akustyczna, klasyczna czy elektryczna",
    seoTitle: "Jaka gitara na początek? Akustyczna, klasyczna, elektryk",
    description:
      "Jaka gitara na początek dla dorosłego: akustyczna, klasyczna czy elektryczna, ile wydać na pierwszy instrument i jak sprawdzić go w sklepie.",
    updated: "2026-11-24",
    readMinutes: 7,
    image: img("sklep-z-gitarami", "Gitary akustyczne zawieszone na ścianie w sklepie muzycznym"),
  },
  electric: {
    slug: "nauka-gry-na-gitarze-elektrycznej",
    title: "Nauka gry na gitarze elektrycznej od zera — poradnik dla dorosłych",
    seoTitle: "Nauka gry na gitarze elektrycznej od zera — dla dorosłych",
    description:
      "Jak zacząć naukę gry na gitarze elektrycznej jako dorosły: czy to trudniejsze niż akustyk, jaki zestaw kupić, jak ćwiczyć w bloku i co grać.",
    updated: "2026-10-03",
    readMinutes: 6,
    image: img("gitara-elektryczna-marshall", "Gitarzysta z gitarą elektryczną siedzi przed wzmacniaczem"),
  },
  songs: {
    slug: "latwe-piosenki-na-gitare",
    title: "Łatwe piosenki na gitarę dla początkujących dorosłych",
    seoTitle: "Łatwe piosenki na gitarę dla początkujących dorosłych",
    description:
      "Łatwe piosenki na gitarę z chwytami: utwory na 2, 3 i 4 akordy, polskie piosenki na ognisko i rockowe klasyki, które dorośli naprawdę chcą zagrać.",
    updated: "2026-11-24",
    readMinutes: 6,
    image: img("spiewanie-z-gitara-plener", "Dwie kobiety śpiewają i grają na gitarze w plenerze"),
  },
  chordF: {
    slug: "chwyt-f-na-gitarze",
    title: "Chwyt F na gitarze: dlaczego nie wychodzi i co grać zamiast",
    seoTitle: "Chwyt F na gitarze: dlaczego nie wychodzi i co grać zamiast",
    description:
      "Chwyt F (barré) to moment, w którym wielu dorosłych rzuca gitarę. Uproszczone wersje F, typowe błędy i ćwiczenia, które pozwalają zagrać pełne barré.",
    updated: "2026-11-24",
    readMinutes: 5,
    image: img("chwyt-na-gryfie", "Palce dociskają struny na gryfie gitary"),
  },
  practice: {
    slug: "ile-cwiczyc-na-gitarze",
    title: "Ile ćwiczyć na gitarze dziennie, gdy pracujesz na etacie?",
    seoTitle: "Ile ćwiczyć na gitarze dziennie, gdy pracujesz na etacie?",
    description:
      "Ile ćwiczyć na gitarze dziennie, żeby robić postępy przy pracy na etacie: plan na 15–20 minut, jak go rozłożyć w tygodniu i czego nie robić.",
    updated: "2026-11-24",
    readMinutes: 5,
    image: img("cwiczenie-na-trawie", "Mężczyzna ćwiczy na gitarze akustycznej, siedząc na trawie"),
  },
  selfStudy: {
    slug: "nauka-gry-na-gitarze-samemu-czy-z-nauczycielem",
    title: "Nauka gitary samemu czy z nauczycielem? YouTube i aplikacje kontra lekcje",
    seoTitle: "Nauka gry na gitarze samemu czy z nauczycielem?",
    description:
      "Co opanujesz sam z YouTube i aplikacji, a gdzie bez nauczyciela tracisz miesiące: postawa, rytm, barré. Uczciwe porównanie i tania hybryda.",
    updated: "2026-11-24",
    readMinutes: 6,
    image: img("nauka-we-dwoje", "Mężczyzna pokazuje kobiecie, jak trzymać gitarę"),
  },
  singing: {
    slug: "jak-grac-i-spiewac-jednoczesnie",
    title: "Jak grać na gitarze i śpiewać jednocześnie? 6 kroków, które działają",
    seoTitle: "Jak grać na gitarze i śpiewać jednocześnie? 6 kroków",
    description:
      "Ręce i głos się rozjeżdżają? Metoda w 6 krokach: od mruczenia melodii, przez bicie „na automacie”, do całej piosenki — i jak dobrać tonację.",
    updated: "2026-10-03",
    readMinutes: 5,
    image: img("spiew-i-gitara-mikrofon", "Kobieta śpiewa do mikrofonu i gra na gitarze akustycznej"),
  },
  guitarOrPiano: {
    slug: "gitara-czy-pianino",
    title: "Gitara czy pianino? Co łatwiejsze dla dorosłego — uczciwe porównanie",
    seoTitle: "Gitara czy pianino? Co łatwiejsze dla dorosłego",
    description:
      "Gitara czy pianino po 30-tce: który instrument szybciej daje pierwszy utwór, ile kosztuje sprzęt na start i jak wybrać pod muzykę, którą lubisz.",
    updated: "2026-10-03",
    readMinutes: 4,
    image: img("klawisze-pianina", "Czarno-białe zbliżenie klawiszy pianina"),
  },
  hobby: {
    slug: "gitara-jako-hobby",
    title: "Gitara jako hobby po 30 i 40 — dlaczego warto?",
    seoTitle: "Gitara jako hobby po 30 i 40 — dlaczego warto?",
    description:
      "Szukasz hobby po 30 albo 40? Gitara: ile kosztuje na start, ile wymaga czasu, co daje głowie po pracy i jak zacząć, żeby nie zbierała kurzu.",
    updated: "2026-11-24",
    readMinutes: 5,
    image: img("gitara-hobby-para", "Para po czterdziestce na kanapie, mężczyzna gra na gitarze"),
  },
  comeback: {
    slug: "powrot-do-gry-na-gitarze",
    title: "Powrót do gry na gitarze po przerwie — jak wrócić po latach",
    seoTitle: "Powrót do gry na gitarze po przerwie — jak wrócić po latach",
    description:
      "Wracasz do gitary po latach? Co zostaje w palcach, jak przygotować starą gitarę, plan na dwa tygodnie i pułapki, przez które powrót się nie udaje.",
    updated: "2026-10-14",
    readMinutes: 5,
    image: img("powrot-do-gitary", "Dorosły mężczyzna w swetrze gra na gitarze półakustycznej"),
  },
  firstChords: {
    slug: "akordy-na-gitarze-bez-znajomosci-nut",
    title: "Akordy na gitarze bez znajomości nut — jak czytać chwyty i od czego zacząć",
    seoTitle: "Chwyty gitarowe dla początkujących bez znajomości nut",
    description:
      "Czy do gitary potrzebne są nuty? Jak czytać diagram chwytu i tabulaturę, 5 pierwszych akordów (Em, Am, C, G, D) i plan na pierwszy tydzień nauki.",
    updated: "2026-11-24",
    readMinutes: 5,
    image: img("akord-na-gitarze-akustycznej", "Dłoń układa akord na gryfie gitary akustycznej"),
  },
  fingerPain: {
    slug: "bol-palcow-przy-nauce-gry-na-gitarze",
    title: "Ból palców przy nauce gry na gitarze: ile trwa i co pomaga",
    seoTitle: "Ból palców przy nauce gry na gitarze: ile trwa i co pomaga",
    description:
      "Bolą Cię opuszki od gitary? Ile trwa ból, zanim pojawią się zrogowacenia, co go łagodzi (struny, ustawienie gitary) i kiedy to sygnał ostrzegawczy.",
    updated: "2026-10-14",
    readMinutes: 5,
    image: img("palce-na-strunach", "Czarno-białe zbliżenie palców dociskających struny gitary elektrycznej"),
  },
} satisfies Record<string, ArticleMeta>;

export type ArticleKey = keyof typeof ARTICLES;

/** Kolejność na liście /poradnik i w „Czytaj dalej”: najpierw tematy najbliżej decyzji o lekcjach. */
const order: ArticleKey[] = [
  "firstGuitar", "adults", "comeback", "duration", "prices", "selfStudy", "electric",
  "firstChords", "practice", "chordF", "fingerPain", "songs", "singing", "guitarOrPiano", "hobby",
];

export const articleList: ArticleMeta[] = order.map((key) => ARTICLES[key]);

export const findArticleKey = (slug: string): ArticleKey | undefined =>
  order.find((key) => ARTICLES[key].slug === slug);

export const articlePath = (article: ArticleMeta) => `/poradnik/${article.slug}`;

/** Najnowsza data aktualizacji w rejestrze — <lastmod> listy /poradnik w sitemapie. */
export const latestArticleUpdate = (): string =>
  articleList.reduce((latest, article) => (article.updated > latest ? article.updated : latest), "");

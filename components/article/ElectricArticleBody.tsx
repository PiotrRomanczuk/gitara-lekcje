import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import { ArticleEndCta, InlineBookingCta, articleH2, prose, type TocEntry } from "./ArticleParts";

export const electricToc: TocEntry[] = [
  { id: "czy-trudniej", title: "Czy na gitarze elektrycznej trudniej się nauczyć?" },
  { id: "zestaw", title: "Co kupić na start" },
  { id: "w-bloku", title: "Jak ćwiczyć w bloku i nie przeszkadzać sąsiadom" },
  { id: "pierwsze-miesiace", title: "Co grać w pierwszych miesiącach" },
  { id: "czego-nie-robic", title: "Czego nie robić na początku" },
];

export function ElectricArticleBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        Wielu dorosłych wraca do gitary z jednego powodu: muzyki, której słuchali jako nastolatkowie. Jeśli to rock,
        blues albo metal, nie ma sensu zaczynać od gitary klasycznej „bo tak się powinno”. Na gitarze elektrycznej
        można zacząć od zera — i często jest to łatwiejsze, niż się wydaje.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <p className={prose.p}>
        Nie. Pod wieloma względami jest łatwiej: struny są cieńsze i leżą niżej nad gryfem, więc trzeba je słabiej
        dociskać, a gryf jest węższy. Palce bolą krócej niż na akustyku.
      </p>
      <p className={prose.p}>
        Trudniejsze jest coś innego: wzmacniacz podkreśla każdy błąd. Niechcący dźwięczące struny, które na akustyku
        giną w brzmieniu, na przesterze słychać od razu. Dlatego od początku uczymy się tłumienia strun — to podstawa
        czystego grania.
      </p>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <ul className={prose.ul}>
        <li>
          <strong>Gitara.</strong> Na start najwygodniejsze są modele typu Stratocaster lub Telecaster (np. Yamaha
          Pacifica, Squier, Harley Benton). Nie potrzebujesz od razu gitary do metalu z siedmioma strunami.
        </li>
        <li>
          <strong>Wzmacniacz ćwiczeniowy</strong> o mocy 10–20 W z wyjściem słuchawkowym. Do mieszkania to w zupełności
          wystarczy.
        </li>
        <li><strong>Kabel jack</strong> (3 m), <strong>stroik</strong> na główkę gryfu i kilka kostek o różnej grubości.</li>
        <li><strong>Pasek i statyw</strong> — gitara na statywie, a nie w pokrowcu, częściej trafia do rąk.</li>
      </ul>
      <p className={prose.p}>
        Gotowe „zestawy dla początkujących” bywają wygodne, ale często mają słaby wzmacniacz. Lepiej kupić gitarę i mały
        wzmacniacz osobno. Ile to kosztuje, porównuję w artykule{" "}
        <Link href={articlePath(ARTICLES.firstGuitar)} className="underline">jaka gitara na początek</Link>.
      </p>
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <p className={prose.p}>
        To przewaga elektryka nad akustykiem: bez wzmacniacza gitara elektryczna gra cicho, a ze słuchawkami nie
        słychać jej wcale. Można ćwiczyć wieczorem po pracy, kiedy dzieci sąsiadów śpią.
      </p>
      <ul className={prose.ul}>
        <li><strong>Słuchawki we wzmacniaczu</strong> — najprostsze rozwiązanie.</li>
        <li><strong>Interfejs audio i komputer lub telefon</strong> z programem do symulacji wzmacniaczy.</li>
        <li><strong>Głośność „rozmowy”</strong> w ciągu dnia — taki poziom w bloku zwykle nikomu nie przeszkadza.</li>
      </ul>
      <InlineBookingCta />
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <ol className={prose.ol}>
        <li>
          <strong>Riffy na jednej strunie</strong>, np. „Seven Nation Army” The White Stripes. Uczą rytmu i orientacji
          na gryfie.
        </li>
        <li>
          <strong>Power chordy</strong> — chwyty na dwóch–trzech strunach, na których opiera się większość rocka. Na nich
          zagrasz m.in. „Smells Like Teen Spirit” Nirvany czy „Smoke on the Water” Deep Purple.
        </li>
        <li>
          <strong>Skala pentatoniczna molowa</strong> — pierwszy krok do solówek i improwizacji z podkładem z YouTube.
        </li>
        <li>
          <strong>Zwykłe akordy otwarte</strong> (C, G, D, Em, Am) — też się przydadzą, bo wiele piosenek rockowych gra
          się na czystym brzmieniu.
        </li>
      </ol>
      <h2 id={toc[4].id} className={articleH2}>{toc[4].title}</h2>
      <ul className={prose.ul}>
        <li><strong>Ćwiczenie na mocnym przesterze</strong> — maskuje błędy. Ćwicz na czystym albo lekko przesterowanym brzmieniu.</li>
        <li><strong>Kręcenie gałkami zamiast grania</strong> — efekty i brzmienia to wciągająca pułapka. Najpierw palce.</li>
        <li><strong>Solówki przed rytmem</strong> — 90% grania w zespole to akompaniament.</li>
      </ul>
      <p className={prose.p}>
        Na lekcjach uczę gry na gitarze akustycznej i elektrycznej. Ile trwa droga od pierwszego riffu do grania
        z innymi, opisuję w tekście{" "}
        <Link href={articlePath(ARTICLES.duration)} className="underline">ile trwa nauka gry na gitarze</Link>.
      </p>
      <ArticleEndCta />
    </article>
  );
}

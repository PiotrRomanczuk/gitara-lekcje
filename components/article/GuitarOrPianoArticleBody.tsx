import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import { ArticleEndCta, articleH2, prose, type TocEntry } from "./ArticleParts";
import { ArticleTable } from "./ArticleTable";

export const guitarOrPianoToc: TocEntry[] = [
  { id: "na-start", title: "Co łatwiejsze na start?" },
  { id: "pozniej", title: "Co trudniejsze później?" },
  { id: "sprzet", title: "Sprzęt: koszt i miejsce" },
  { id: "po-muzyce", title: "Wybierz po muzyce, nie po trudności" },
];

const comparison = [
  ["Pierwszy dźwięk", "Trzeba docisnąć strunę; palce bolą przez pierwsze tygodnie", "Wystarczy nacisnąć klawisz"],
  ["Akompaniament do śpiewu", "Kilka chwytów i bicie — szybko", "Dwie ręce z różnymi zadaniami — dłużej"],
  ["Teoria i nuty", "Można grać bez nut (chwyty, tabulatury)", "Klawiatura ułatwia zrozumienie teorii; nuty bardziej potrzebne"],
  ["Sprzęt na start", "ok. 500–1500 zł, mieści się w szafie", "Pianino cyfrowe 88 klawiszy: zwykle od ok. 2000 zł, zajmuje miejsce"],
];

export function GuitarOrPianoArticleBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        Uczę gry na gitarze, ale postaram się odpowiedzieć uczciwie: żaden z tych instrumentów nie jest obiektywnie
        łatwiejszy. Każdy jest łatwiejszy w czym innym — a dorosłemu, który ma ograniczony czas, warto wiedzieć w czym.
      </p>
      <ArticleTable head={["Cecha", "Gitara", "Pianino"]} rows={comparison} />
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <p className={prose.p}>
        <strong>Pierwsze dni są łatwiejsze na pianinie.</strong> Dźwięki leżą w rzędzie, każdy klawisz brzmi czysto, nic
        nie boli. Na gitarze trzeba najpierw nauczyć się dociskać struny, a opuszki palców przez kilka tygodni protestują.
      </p>
      <p className={prose.p}>
        <strong>Pierwsza piosenka jest szybsza na gitarze.</strong> Po kilku tygodniach znasz cztery chwyty i możesz
        akompaniować do śpiewu. Na pianinie zagranie piosenki z akompaniamentem wymaga koordynacji dwóch rąk, co zwykle
        trwa dłużej.
      </p>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <p className={prose.p}>
        Na gitarze ścianą bywa chwyt barré i rytm — tu pomaga{" "}
        <Link href={articlePath(ARTICLES.chordF)} className="underline">poradnik o chwycie F</Link>. Na pianinie trudna
        jest niezależność rąk i czytanie nut z dwóch pięciolinii jednocześnie. Oba progi da się przejść; różnią się tym,
        kiedy się pojawiają.
      </p>
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <p className={prose.p}>
        Gitara jest tańsza i mobilna — zabierzesz ją na działkę, na wyjazd, do znajomych. Pianino cyfrowe z ważoną
        klawiaturą kosztuje więcej i stoi w jednym miejscu. Oba instrumenty mają za to jedną wspólną zaletę dla
        mieszkających w bloku: wersje elektryczne i cyfrowe można podłączyć do słuchawek.
      </p>
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <ul className={prose.ul}>
        <li><strong>Chcesz śpiewać przy ognisku, grać rock, pop, bluesa</strong> — gitara.</li>
        <li><strong>Marzysz o muzyce klasycznej, filmowej, jazzowych harmoniach</strong> — pianino.</li>
        <li><strong>Chcesz instrument „na zawsze w domu”</strong>, do grania wieczorami w słuchawkach — oba się sprawdzą.</li>
      </ul>
      <p className={prose.p}>
        Najważniejsze, żeby wybrać instrument, na którym chcesz grać konkretną muzykę. To ona będzie Cię motywować do
        ćwiczeń, a nie to, który instrument jest „łatwiejszy”. Jeśli wybierasz gitarę, zacznij od tekstu{" "}
        <Link href={articlePath(ARTICLES.firstGuitar)} className="underline">jaka gitara na początek</Link>.
      </p>
      <ArticleEndCta />
    </article>
  );
}

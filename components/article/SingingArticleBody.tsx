import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import { ArticleEndCta, InlineBookingCta, articleH2, prose, type TocEntry } from "./ArticleParts";

export const singingToc: TocEntry[] = [
  { id: "dlaczego", title: "Dlaczego ręce i głos się rozjeżdżają" },
  { id: "6-krokow", title: "6 kroków do grania ze śpiewem" },
  { id: "tonacja", title: "Dopasuj tonację do swojego głosu" },
  { id: "pierwsze-piosenki", title: "Od jakich piosenek zacząć" },
];

export function SingingArticleBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        Dla wielu dorosłych to cel numer jeden: zagrać i zaśpiewać przy ognisku, na urodzinach albo po prostu w domu.
        Sama gitara wychodzi, sam śpiew też — a razem wszystko się sypie. To normalne i da się to przećwiczyć jak każdą
        inną umiejętność.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <p className={prose.p}>
        Mózg nie lubi robić dwóch rzeczy naraz, jeśli żadna z nich nie jest automatyczna. Gdy myślisz o zmianie
        chwytu, gubisz tekst; gdy myślisz o tekście, prawa ręka przestaje bić. Rozwiązanie: najpierw sprawić, żeby
        gitara grała „sama”, a dopiero potem dokładać głos.
      </p>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <ol className={prose.ol}>
        <li>
          <strong>Graj piosenkę bez patrzenia na gryf.</strong> Chwyty i bicie muszą wychodzić bez myślenia, np. kiedy
          rozmawiasz albo patrzysz w telewizor.
        </li>
        <li><strong>Graj i nuć melodię</strong> — bez słów. Głos szuka swojego miejsca w rytmie.</li>
        <li><strong>Graj i mów tekst rytmicznie</strong>, jak rap. Słowa układają się w takty.</li>
        <li>
          <strong>Zaznacz w tekście zmiany akordów</strong> nad konkretnymi sylabami. Ćwicz same miejsca zmian: sylaba
          + nowy chwyt w tej samej chwili.
        </li>
        <li>
          <strong>Uprość bicie.</strong> Na czas nauki śpiewu graj cztery równe uderzenia w dół na takt. Pełne bicie
          wróci, kiedy całość się „skleja”.
        </li>
        <li><strong>Całość w wolnym tempie</strong>, potem stopniowo szybciej — aż do tempa oryginału.</li>
      </ol>
      <InlineBookingCta />
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <p className={prose.p}>
        Częsty powód, dla którego „nie umiem śpiewać”: piosenka jest za wysoko albo za nisko dla Twojego głosu.
        Oryginalna tonacja jest dopasowana do wokalisty, nie do Ciebie.
      </p>
      <ul className={prose.ul}>
        <li><strong>Kapodaster</strong> podnosi tonację bez zmiany chwytów. Przesuwaj go próg po progu, aż śpiewa się wygodnie.</li>
        <li>
          <strong>Transpozycja</strong> — te same akordy przeniesione o kilka półtonów w dół. Serwisy z akordami mają
          zwykle przycisk do zmiany tonacji.
        </li>
        <li><strong>Śpiewaj na pół głosu</strong> — na początku ważniejsze jest trafianie w rytm niż siła głosu.</li>
      </ul>
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <p className={prose.p}>
        Najlepsze na start są piosenki, w których akordy zmieniają się rzadko i równo, np. co takt — wtedy jest czas
        na złapanie nowego chwytu. Gotową listę z akordami znajdziesz w artykule{" "}
        <Link href={articlePath(ARTICLES.songs)} className="underline">łatwe piosenki na gitarę</Link>.
      </p>
      <p className={prose.p}>
        Na lekcjach regularnie pracujemy nad graniem ze śpiewem — zaczynamy od piosenek, które znasz i lubisz, w
        tonacji dobranej do Twojego głosu.
      </p>
      <ArticleEndCta />
    </article>
  );
}

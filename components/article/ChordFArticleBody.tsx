import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import { ArticleEndCta, InlineBookingCta, articleH2, prose, type TocEntry } from "./ArticleParts";
import { ArticleTable } from "./ArticleTable";

export const chordFToc: TocEntry[] = [
  { id: "dlaczego-trudny", title: "Dlaczego chwyt F jest taki trudny?" },
  { id: "uproszczone", title: "Uproszczony chwyt F: wersje bez pełnego barré" },
  { id: "bledy", title: "Najczęstsze błędy przy barré" },
  { id: "cwiczenia", title: "Ćwiczenia: jak dojść do pełnego F" },
  { id: "jak-ominac", title: "Jak ominąć F w piosence" },
];

/** Zapis od najgrubszej struny (E) do najcieńszej (e): x = struna nie gra, 0 = pusta struna. */
const shapes = [
  ["Fmaj7", "x x 3 2 1 0", "Najłatwiejsza. Brzmi „miękko”, ale w większości piosenek pasuje zamiast F."],
  ["Małe F", "x x 3 2 1 1", "Palec wskazujący dociska tylko dwie najcieńsze struny — mini barré."],
  ["F na 5 strunach", "x 3 3 2 1 1", "Krok pośredni: trzeci palec na strunie A, bez basu na strunie E."],
  ["Pełne F (barré)", "1 3 3 2 1 1", "Palec wskazujący przyciska wszystkie struny na 1. progu."],
];

export function ChordFArticleBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        Pierwsze chwyty idą gładko: Em, Am, C, G, D. Potem w piosence pojawia się F i wszystko staje. Struny brzęczą,
        palec boli, a zmiana chwytu trwa sekundę za długo. To moment, w którym wielu dorosłych odkłada gitarę. Dobra
        wiadomość: każdy przez to przechodził i są na to sprawdzone sposoby.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <p className={prose.p}>
        Pełny chwyt F to barré: palec wskazujący przyciska wszystkie sześć strun naraz, a pozostałe trzy palce
        układają kształt akordu. Do tego dochodzi pierwszy próg: tuż przy siodełku struna stawia największy opór,
        a nadgarstek jest najmocniej zgięty. Jeśli siodełko jest za wysoko nacięte, jest jeszcze trudniej (to naprawi
        lutnik). Na klasycznej i akustycznej gitarze to najtrudniejsze miejsce do barré.
      </p>
      <p className={prose.p}>
        Nie chodzi o siłę. Barré wymaga przede wszystkim dobrego ułożenia dłoni — siła przychodzi sama, z czasem.
      </p>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <ArticleTable head={["Wersja", "Progi od grubej struny", "Kiedy grać"]} rows={shapes} />
      <p className={prose.p}>
        Liczby to progi na kolejnych strunach, od najgrubszej (E) do najcieńszej (e); „x” oznacza strunę, której nie
        grasz, a „0” pustą strunę. Zacznij od Fmaj7, przejdź do małego F i stopniowo dokładaj struny. Pełne F przyjdzie naturalnie, kiedy
        poprzednie wersje będą wychodzić bez myślenia.
      </p>
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <ul className={prose.ul}>
        <li>
          <strong>Palec wskazujący płasko, miękką częścią.</strong> Obróć go lekko na bok, w stronę główki gitary —
          twardsza, koścista krawędź lepiej dociska struny.
        </li>
        <li><strong>Palec za daleko od progu.</strong> Trzymaj go tuż przy metalowym progu, a nie na środku pola.</li>
        <li><strong>Kciuk wysoko nad gryfem.</strong> Przy barré kciuk schodzi niżej, mniej więcej na środek tylnej części gryfu.</li>
        <li><strong>Ściskanie zamiast ciągnięcia.</strong> Pomaga lekkie przyciągnięcie gitary ramieniem do siebie, a nie zaciskanie dłoni.</li>
        <li><strong>Struny za wysoko.</strong> Jeśli barré nie wychodzi nawet na 5. progu, gitara może wymagać ustawienia.</li>
      </ul>
      <InlineBookingCta />
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <ol className={prose.ol}>
        <li>
          <strong>Zacznij wyżej na gryfie.</strong> Ten sam kształt na 5. progu daje akord A i wymaga mniej siły niż F na 1.
          progu. Potem schodź próg po progu w dół.
        </li>
        <li><strong>Sam palec wskazujący.</strong> Połóż go na wszystkich strunach i zagraj każdą osobno. Popraw te, które brzęczą.</li>
        <li><strong>Zmiana C ↔ F i Am ↔ F</strong> przez minutę dziennie. Licz, ile zmian zdążysz zrobić — ten wynik rośnie z tygodnia na tydzień.</li>
        <li><strong>Krótko i często.</strong> Pięć minut barré dziennie daje więcej niż pół godziny raz w tygodniu i nie przeciąża dłoni.</li>
      </ol>
      <p className={prose.p}>
        U większości osób pełne barré zaczyna brzmieć czysto po kilku tygodniach regularnych ćwiczeń. Ból mięśni dłoni
        po ćwiczeniu jest normalny; ostry ból w nadgarstku już nie — wtedy zrób przerwę.
      </p>
      <h2 id={toc[4].id} className={articleH2}>{toc[4].title}</h2>
      <p className={prose.p}>
        Jeśli piosenka jest w tonacji C (akordy C, F, G, Am), przenieś ją do tonacji G: zamiast C, F, G, Am grasz G, C,
        D, Em — bez żadnego barré. Jeśli wersja w G jest za nisko do śpiewania, załóż kapodaster na 5. próg i zagraj te
        same łatwe chwyty: zabrzmią w oryginalnej tonacji.
      </p>
      <p className={prose.p}>
        Lista piosenek bez chwytu F jest w artykule{" "}
        <Link href={articlePath(ARTICLES.songs)} className="underline">łatwe piosenki na gitarę</Link>.
      </p>
      <ArticleEndCta />
    </article>
  );
}

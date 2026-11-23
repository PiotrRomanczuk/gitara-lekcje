import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import { site } from "@/lib/site";
import { ArticleEndCta, InlineBookingCta, articleH2, prose, type TocEntry } from "./ArticleParts";
import { ArticleTable } from "./ArticleTable";

export const selfStudyToc: TocEntry[] = [
  { id: "porownanie", title: "Samemu, z aplikacji czy z nauczycielem — porównanie" },
  { id: "co-samemu", title: "Co da się opanować samemu" },
  { id: "aplikacje-youtube", title: "Aplikacje i YouTube: plusy i minusy" },
  { id: "nauczyciel", title: "Gdzie nauczyciel oszczędza miesiące" },
  { id: "polaczenie", title: "Najlepsze połączenie" },
];

const comparison = [
  ["YouTube i śpiewniki", "0 zł", "Brak", "Musisz ułożyć go sam", "Tylko własna"],
  ["Aplikacja", "Abonament", "Automatyczna: czy trafiasz w dźwięki", "Gotowy, ten sam dla wszystkich", "Przypomnienia, punkty"],
  ["Lekcje 1:1", `${site.prices.single} zł / h`, "Od człowieka: ułożenie dłoni, rytm, brzmienie", "Dopasowany do Ciebie", "Stały termin i ktoś, kto zauważy postęp"],
];

export function SelfStudyArticleBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        Uczę gry na gitarze, więc łatwo byłoby napisać, że bez nauczyciela się nie da. To nieprawda — wielu świetnych
        gitarzystów uczyło się samodzielnie. Pytanie brzmi raczej: ile czasu chcesz na to poświęcić i ile błędów
        będziesz potem oduczać.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <ArticleTable head={["Sposób", "Koszt", "Informacja zwrotna", "Plan nauki", "Motywacja"]} rows={comparison} />
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <ul className={prose.ul}>
        <li><strong>Podstawowe chwyty i proste piosenki</strong> — z diagramów i filmów nauczysz się ich bez problemu.</li>
        <li><strong>Strojenie gitary</strong> — stroik albo darmowa aplikacja w telefonie.</li>
        <li><strong>Czytanie tabulatur</strong> — to prosty zapis, wystarczy jeden filmik.</li>
        <li><strong>Riffy i melodie</strong> ze znanych utworów — w internecie jest ich mnóstwo.</li>
      </ul>
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <p className={prose.p}>
        <strong>Aplikacje</strong> takie jak Yousician czy Simply Guitar słuchają przez mikrofon, czy trafiasz w
        dźwięki, i prowadzą krok po kroku; Fender Play to przede wszystkim kurs wideo. To dobry sposób na pierwsze tygodnie i na regularność. Nie zobaczą jednak,
        że trzymasz kciuk za wysoko albo spinasz ramię — a to są błędy, które później blokują postępy.
      </p>
      <p className={prose.p}>
        <strong>YouTube</strong> ma wszystko, i to jest jego problem. Bez planu łatwo skakać z filmu na film, uczyć się
        dziesięciu początków piosenek i żadnej do końca. Dorosłym z ograniczonym czasem szczególnie szkoda tych godzin.
      </p>
      <InlineBookingCta />
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <ul className={prose.ul}>
        <li>
          <strong>Technika od pierwszej lekcji.</strong> Ułożenie dłoni, nadgarstka i kciuka poprawione na starcie
          oszczędza miesiące walki z barré i bólu przedramienia.
        </li>
        <li><strong>Rytm.</strong> Najczęstszy problem samouków: chwyty są dobre, ale piosenka „nie płynie”. Nauczyciel to słyszy od razu.</li>
        <li><strong>Plan pod Ciebie.</strong> Repertuar, którego słuchasz, i tempo dopasowane do tego, ile masz czasu.</li>
        <li>
          <strong>Regularność.</strong> Stały termin w tygodniu działa jak umówiony trening — trudniej odpuścić, kiedy
          ktoś czeka.
        </li>
        <li><strong>Odpowiedzi na pytania</strong> w chwili, gdy się pojawiają, a nie po godzinie szukania na forach.</li>
      </ul>
      <h2 id={toc[4].id} className={articleH2}>{toc[4].title}</h2>
      <p className={prose.p}>
        W praktyce najlepiej działa połączenie: <strong>lekcja raz w tygodniu</strong>, krótkie ćwiczenia w domu i
        YouTube jako źródło nowych piosenek. Nauczyciel ustawia technikę i plan, a internet daje repertuar. Jak
        ułożyć ćwiczenia w tygodniu, piszę w tekście{" "}
        <Link href={articlePath(ARTICLES.practice)} className="underline">ile ćwiczyć na gitarze dziennie</Link>.
      </p>
      <p className={prose.p}>
        Jeśli dopiero sprawdzasz, czy gitara jest dla Ciebie, zacznij samodzielnie albo od jednej lekcji — na pierwszej
        ustalimy, czego chcesz się nauczyć i ile realnie to potrwa. Ceny lekcji w Warszawie porównuję{" "}
        <Link href={articlePath(ARTICLES.prices)} className="underline">w osobnym artykule</Link>.
      </p>
      <ArticleEndCta />
    </article>
  );
}

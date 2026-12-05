import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import { site } from "@/lib/site";
import { ArticleEndCta, InlineBookingCta, articleH2, prose, type TocEntry } from "./ArticleParts";

export const hobbyToc: TocEntry[] = [
  { id: "dlaczego", title: "Dlaczego gitara to dobre hobby po 30 i 40" },
  { id: "koszt", title: "Ile kosztuje na start" },
  { id: "czas", title: "Ile czasu wymaga" },
  { id: "jak-zaczac", title: "Jak zacząć, żeby gitara nie zbierała kurzu" },
];

export function HobbyArticleBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        Po trzydziestce wiele osób łapie się na tym, że praca i obowiązki zajęły cały dzień, a „coś dla siebie”
        sprowadza się do telefonu na kanapie. Gitara to hobby, które da się zmieścić w zajętym grafiku i które daje
        konkretne efekty: za kilka miesięcy zagrasz piosenki, których dziś nie umiesz.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <ul className={prose.ul}>
        <li>
          <strong>Wyłącza głowę po pracy.</strong> Gra na instrumencie wymaga pełnej uwagi — trudno w tym czasie
          myśleć o mailach.
        </li>
        <li><strong>Postęp widać i słychać.</strong> W pracy efekty bywają rozmyte, tu po miesiącu grasz rzeczy, które wcześniej były poza zasięgiem.</li>
        <li><strong>Bez ekranu.</strong> 20 minut dziennie bez telefonu i komputera.</li>
        <li><strong>W domu, o dowolnej porze.</strong> Nie trzeba dojeżdżać ani dopasowywać się do grafiku zajęć.</li>
        <li>
          <strong>Dla introwertyków i towarzyskich.</strong> Można grać tylko dla siebie albo przy ognisku, z
          przyjaciółmi, z dziećmi.
        </li>
      </ul>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <p className={prose.p}>
        Przyzwoita gitara na start to ok. 500–1500 zł (szczegóły w tekście{" "}
        <Link href={articlePath(ARTICLES.firstGuitar)} className="underline">jaka gitara na początek</Link>). Lekcje to
        koszt stały: u mnie pakiet 4 lekcji ze stałym terminem kosztuje {site.prices.monthly} zł miesięcznie. Można też
        zacząć samodzielnie — porównanie obu dróg jest w artykule{" "}
        <Link href={articlePath(ARTICLES.selfStudy)} className="underline">samemu czy z nauczycielem</Link>.
      </p>
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <p className={prose.p}>
        Mniej, niż się wydaje: 15–20 minut dziennie i jedna lekcja w tygodniu to plan, który dorośli realnie
        utrzymują. Gotowy rozkład ćwiczeń jest w tekście{" "}
        <Link href={articlePath(ARTICLES.practice)} className="underline">ile ćwiczyć na gitarze, gdy pracujesz na etacie</Link>.
      </p>
      <InlineBookingCta />
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <ol className={prose.ol}>
        <li><strong>Wybierz jedną piosenkę</strong>, którą chcesz zagrać, i zrób z niej cel na pierwsze dwa miesiące.</li>
        <li><strong>Postaw gitarę na statywie</strong> w miejscu, przez które codziennie przechodzisz.</li>
        <li><strong>Umów stały termin</strong> — lekcji albo własnej sesji ćwiczeń, tak jak trening na siłowni.</li>
        <li>
          <strong>Przetrwaj pierwsze 2–3 tygodnie.</strong> Wtedy opuszki bolą najmocniej i wszystko idzie wolno; po 4–6 tygodniach ból zwykle znika i robi się
          dużo przyjemniej.
        </li>
      </ol>
      <p className={prose.p}>
        Jeśli zastanawiasz się, czy to nie za późno, przeczytaj{" "}
        <Link href={articlePath(ARTICLES.adults)} className="underline">tekst o nauce gry na gitarze dla dorosłych</Link>.
        Krótko: nie jest.
      </p>
      <ArticleEndCta />
    </article>
  );
}

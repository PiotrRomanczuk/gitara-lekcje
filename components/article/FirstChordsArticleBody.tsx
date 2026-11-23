import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import { ArticleEndCta, InlineBookingCta, articleH2, prose, type TocEntry } from "./ArticleParts";
import { ArticleTable } from "./ArticleTable";

export const firstChordsToc: TocEntry[] = [
  { id: "czy-potrzebne-nuty", title: "Czy do gitary potrzebne są nuty?" },
  { id: "diagram-chwytu", title: "Jak czytać diagram chwytu" },
  { id: "pierwsze-akordy", title: "5 pierwszych akordów" },
  { id: "tabulatura", title: "Akordy nad tekstem i tabulatura" },
  { id: "pierwszy-tydzien", title: "Plan na pierwszy tydzień" },
];

/** Zapis od najgrubszej struny (E) do najcieńszej (e): x = struna nie gra, 0 = pusta struna. */
const chords = [
  ["Em", "0 2 2 0 0 0", "Dwa palce, grają wszystkie struny. Najlepszy pierwszy akord."],
  ["Am", "x 0 2 2 1 0", "Kształt jak Em przesunięty o strunę niżej, plus palec wskazujący."],
  ["C", "x 3 2 0 1 0", "Palce rozłożone po trzech progach — wymaga trochę rozciągnięcia."],
  ["G", "3 2 0 0 0 3", "Grają wszystkie struny; palce na obu skrajnych strunach."],
  ["D", "x x 0 2 3 2", "Trójkąt z trzech palców, grają tylko cztery najcieńsze struny."],
];

export function FirstChordsArticleBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        „Nie znam nut, więc gitara chyba nie dla mnie” — słyszę to od dorosłych bardzo często. Tymczasem większość
        osób, które grają przy ognisku, na imprezach czy w zespołach, nut nie czyta. Do grania piosenek wystarczą
        chwyty, czyli akordy, i kilka prostych zapisów, których nauczysz się w jeden wieczór.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <p className={prose.p}>
        Do grania piosenek — nie. Utwory rozrywkowe zapisuje się nazwami akordów nad tekstem albo tabulaturą, a obie
        formy pokazują od razu, gdzie położyć palce. Nuty przydają się w gitarze klasycznej i przy graniu melodii z
        zapisu. Możesz się ich nauczyć później, jeśli zechcesz, ale nie są warunkiem startu.
      </p>
      <p className={prose.p}>
        Nie potrzebujesz też „słuchu absolutnego”. Do strojenia wystarczy darmowa aplikacja z tunerem, a poczucie
        rytmu rozwija się z każdą zagraną piosenką.
      </p>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <p className={prose.p}>
        Diagram chwytu to rysunek fragmentu gryfu, jakbyś patrzył na gitarę ustawioną pionowo, główką do góry:
      </p>
      <ul className={prose.ul}>
        <li><strong>Pionowe linie</strong> to struny — po lewej najgrubsza (E), po prawej najcieńsza (e).</li>
        <li><strong>Poziome linie</strong> to progi; gruba kreska na górze oznacza początek gryfu.</li>
        <li><strong>Kropki</strong> pokazują, gdzie dociskasz strunę. Cyfra w kropce to palec: 1 wskazujący, 2 środkowy, 3 serdeczny, 4 mały.</li>
        <li><strong>„o” nad struną</strong> — gra pusta struna; <strong>„x”</strong> — tej struny nie grasz.</li>
      </ul>
      <p className={prose.p}>
        W tabeli niżej ten sam chwyt zapisuję liczbami: każda liczba to próg na kolejnej strunie, od najgrubszej do
        najcieńszej.
      </p>
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <ArticleTable head={["Akord", "Progi od grubej struny", "Wskazówka"]} rows={chords} />
      <p className={prose.p}>
        Te pięć akordów wystarcza do setek piosenek. Dociskaj struny opuszkami, tuż przy metalowym progu, i sprawdź
        każdy chwyt struna po strunie: jeśli któraś brzęczy albo jest stłumiona, popraw ułożenie palca. Chwyt F na razie
        pomiń — ma osobny artykuł:{" "}
        <Link href={articlePath(ARTICLES.chordF)} className="underline">chwyt F na gitarze</Link>.
      </p>
      <InlineBookingCta />
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <p className={prose.p}>
        <strong>Akordy nad tekstem</strong> to najpopularniejszy zapis piosenek w śpiewnikach i serwisach z chwytami.
        Nazwa akordu stoi nad sylabą, na której go zmieniasz. Taki zapis nie mówi nic o rytmie — dlatego zanim zagrasz
        piosenkę, posłuchaj nagrania.
      </p>
      <p className={prose.p}>
        <strong>Tabulatura</strong> to sześć poziomych linii, czyli sześć strun. Tym razem najcieńsza struna jest na
        górze, a najgrubsza na dole. Liczba na linii oznacza próg, który dociskasz; liczby jedna pod drugą grasz razem.
        Tabulatura przydaje się do riffów i melodii, a do akompaniamentu wystarczą nazwy akordów.
      </p>
      <h2 id={toc[4].id} className={articleH2}>{toc[4].title}</h2>
      <ol className={prose.ol}>
        <li><strong>Dzień 1–2:</strong> Em i Am. Ułóż chwyt, zagraj każdą strunę osobno, potem wszystkie razem.</li>
        <li><strong>Dzień 3–4:</strong> dodaj C i G. Ćwicz zmiany parami: Em ↔ G, Am ↔ C — minutę bez przerwy.</li>
        <li><strong>Dzień 5:</strong> D i zmiana G ↔ D, najczęstsza para w piosenkach.</li>
        <li>
          <strong>Dzień 6–7:</strong> pierwsza piosenka na G, D, C i Em, w wolnym tempie, z prostym biciem w dół na
          każdą miarę.
        </li>
      </ol>
      <p className={prose.p}>
        Przez pierwsze dni opuszki mogą boleć — to normalne: bolą najmocniej przez pierwsze 2–3 tygodnie, a po 4–6 tygodniach regularnego grania ból zwykle znika; więcej w tekście{" "}
        <Link href={articlePath(ARTICLES.fingerPain)} className="underline">ból palców przy nauce gitary</Link>. Gotowe
        piosenki na te chwyty znajdziesz w artykule{" "}
        <Link href={articlePath(ARTICLES.songs)} className="underline">łatwe piosenki na gitarę</Link>.
      </p>
      <ArticleEndCta />
    </article>
  );
}

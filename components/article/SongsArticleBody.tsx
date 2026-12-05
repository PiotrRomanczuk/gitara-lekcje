import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import { ArticleEndCta, InlineBookingCta, articleH2, prose, type TocEntry } from "./ArticleParts";
import { ArticleTable } from "./ArticleTable";

export const songsToc: TocEntry[] = [
  { id: "2-akordy", title: "Piosenki na 2 akordy" },
  { id: "3-akordy", title: "Piosenki na 3 akordy" },
  { id: "4-akordy", title: "Piosenki na 4–5 akordów" },
  { id: "polskie", title: "Polskie piosenki na ognisko" },
  { id: "jak-cwiczyc", title: "Jak przećwiczyć piosenkę, żeby wyszła" },
];

const head = ["Piosenka", "Wykonawca", "Akordy"];

const twoChords = [
  ["A Horse with No Name", "America", "Em, D6add9 (na zmianę przez całą piosenkę)"],
  ["Jambalaya (On the Bayou)", "Hank Williams", "C, G7"],
];

const threeChords = [
  ["Bad Moon Rising", "Creedence Clearwater Revival", "D, A, G"],
  ["Twist and Shout", "The Beatles", "D, G, A"],
  ["Sweet Home Alabama", "Lynyrd Skynyrd", "D, C, G"],
];

const fourChords = [
  ["Knockin’ on Heaven’s Door", "Bob Dylan", "G, D, Am, C"],
  ["Zombie", "The Cranberries", "Em, C, G, D"],
  ["Stand by Me", "Ben E. King", "G, Em, C, D (z oryginałem: kapodaster na 2. progu)"],
  ["I’m Yours", "Jason Mraz", "G, D, Em, C (z oryginałem: kapodaster na 4. progu)"],
  ["Wild Thing", "The Troggs", "A, D, E, G (G–A w części „come on, hold me tight”)"],
  ["Wonderwall", "Oasis", "Em7, G, Dsus4, A7sus4, w refrenie też Cadd9 (kapodaster na 2. progu)"],
];

export function SongsArticleBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        Najlepsza motywacja do ćwiczeń to piosenka, którą naprawdę chcesz zagrać. Dorośli nie muszą zaczynać od
        „Wlazł kotek na płotek” — wiele znanych utworów opiera się na dwóch–czterech prostych akordach. Poniżej lista
        sprawdzonych tytułów, uporządkowana od najłatwiejszych.
      </p>
      <p className={prose.p}>
        Tonacje i chwyty podaję w wersjach najprostszych do zagrania na gitarze. Teksty znajdziesz w serwisach z
        tekstami piosenek — tutaj są tylko akordy.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <ArticleTable head={head} rows={twoChords} />
      <p className={prose.p}>
        Dwa akordy to idealne ćwiczenie pierwszej płynnej zmiany chwytu w rytmie — ręka uczy się jednego ruchu.
      </p>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <ArticleTable head={head} rows={threeChords} />
      <p className={prose.p}>
        Trzy akordy — tonika, subdominanta i dominanta — to szkielet rock and rolla i bluesa. Kiedy je opanujesz w
        jednej tonacji, zagrasz dziesiątki innych piosenek.
      </p>
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <ArticleTable head={head} rows={fourChords} />
      <p className={prose.p}>
        Zestaw G, D, Em, C to „cztery akordy popu” — w różnej kolejności pojawiają się w setkach przebojów. Jeśli
        przytrafi Ci się piosenka z chwytem F, zajrzyj do tekstu{" "}
        <Link href={articlePath(ARTICLES.chordF)} className="underline">o chwycie F i jego prostszych wersjach</Link>.
      </p>
      <InlineBookingCta />
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <p className={prose.p}>
        Na polskich ogniskach od lat królują m.in. „Hej, sokoły”, „Bieszczadzkie anioły” Starego Dobrego Małżeństwa,
        „Autobiografia” Perfectu i „Whisky” Dżemu. Ich akordy są w każdym śpiewniku, ale uwaga: ta sama piosenka bywa
        zapisana w kilku tonacjach.
      </p>
      <ul className={prose.ul}>
        <li><strong>Szukaj wersji bez chwytów barré</strong> (oznaczanych często jako F, Bm, Fis-moll).</li>
        <li><strong>Użyj kapodastra</strong> — pozwala grać łatwymi chwytami w wyższej tonacji, dopasowanej do głosu.</li>
        <li><strong>Polskie śpiewniki zapisują akordy molowe małą literą</strong> (a = Am, e = Em) i używają „H” zamiast „B”.</li>
      </ul>
      <h2 id={toc[4].id} className={articleH2}>{toc[4].title}</h2>
      <ol className={prose.ol}>
        <li><strong>Najpierw same zmiany chwytów</strong> — bez bicia, tylko przekładanie palców tam i z powrotem.</li>
        <li><strong>Potem proste bicie</strong>: cztery uderzenia w dół na takt. Bardziej złożone bicie dodasz później.</li>
        <li><strong>Graj wolniej, niż myślisz</strong> — płynnie i wolno jest lepiej niż szybko z przerwami.</li>
        <li><strong>Dopiero na końcu nagranie</strong>: graj razem z oryginałem (tam, gdzie trzeba, z kapodastrem — patrz tabela), nawet jeśli na początku nie nadążasz.</li>
      </ol>
      <p className={prose.p}>
        Chcesz do tego śpiewać? Mam osobny poradnik:{" "}
        <Link href={articlePath(ARTICLES.singing)} className="underline">jak grać i śpiewać jednocześnie</Link>.
      </p>
      <ArticleEndCta />
    </article>
  );
}

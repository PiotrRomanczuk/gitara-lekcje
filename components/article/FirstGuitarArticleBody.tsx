import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import { BOOKING_HREF } from "@/lib/site";
import { ArticleEndCta, InlineBookingCta, articleH2, prose, type TocEntry } from "./ArticleParts";
import { ArticleTable } from "./ArticleTable";

export const firstGuitarToc: TocEntry[] = [
  { id: "roznice", title: "Akustyczna, klasyczna czy elektryczna — czym się różnią?" },
  { id: "ktora-wybrac", title: "Którą wybrać? Zdecyduje muzyka" },
  { id: "akustyczna-dla-poczatkujacych", title: "Gitara akustyczna dla początkujących: akustyczna czy klasyczna?" },
  { id: "ile-wydac", title: "Ile kosztuje gitara dla początkujących?" },
  { id: "w-sklepie", title: "Jak sprawdzić gitarę w sklepie" },
  { id: "czego-unikac", title: "Czego unikać przy pierwszym zakupie" },
];

const types = [
  ["Klasyczna", "Nylonowe, miękkie", "Szeroki i płaski", "Ciepłe, łagodne", "Najmniej boli palce; klasyka, bossa nova, fingerstyle"],
  ["Akustyczna", "Stalowe", "Węższy", "Głośne, jasne", "Piosenki przy ognisku, pop, akompaniament do śpiewu"],
  ["Elektryczna", "Stalowe, cienkie", "Najwęższy", "Zależy od wzmacniacza", "Rock, blues, metal; potrzebny wzmacniacz lub słuchawki"],
];

const budgets = [
  ["Klasyczna", "ok. 400–900 zł", "Wystarczy na pierwsze 1–2 lata"],
  ["Akustyczna", "ok. 700–1500 zł", "Poniżej tej kwoty częściej trafia się wysoka akcja strun"],
  ["Elektryczna + mały wzmacniacz", "ok. 1200–2200 zł", "Gitara i wzmacniacz ze słuchawkami kupione osobno"],
];

export function FirstGuitarArticleBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        Dorosły, który zaczyna, zwykle pyta o to samo: jaką gitarę kupić, żeby nie przepłacić i żeby nie zniechęcić się
        po dwóch tygodniach. Dobra wiadomość: rodzaj gitary jest mniej ważny, niż się wydaje. Ważniejsze, żeby
        instrument był wygodny, trzymał strój i pasował do muzyki, którą chcesz grać.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <ArticleTable head={["Gitara", "Struny", "Gryf", "Brzmienie", "Dla kogo"]} rows={types} />
      <p className={prose.p}>
        Wszystkie trzy w rozmiarze 4/4 są przeznaczone dla dorosłych. Mniejsze gitary (3/4, 1/2) to instrumenty dla
        dzieci — dorosłemu będzie w nich ciasno.
      </p>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <p className={prose.p}>
        Najczęstszy błąd to kupowanie gitary „do nauki”, a nie do muzyki, której słuchasz. Jeśli marzysz o riffach AC/DC,
        na klasyku szybko się znudzisz. Jeśli chcesz śpiewać przy ognisku, gitara elektryczna w bloku będzie leżeć w
        szafie.
      </p>
      <ul className={prose.ul}>
        <li><strong>Chcesz akompaniować do śpiewu, grać polskie i zagraniczne piosenki</strong> — gitara akustyczna.</li>
        <li><strong>Słuchasz rocka, bluesa, metalu</strong> — gitara elektryczna. Cienkie struny nisko nad gryfem najłatwiej docisnąć.</li>
        <li><strong>Lubisz brzmienie klasyczne, chcesz grać palcami</strong> albo boisz się bólu palców — gitara klasyczna.</li>
        <li><strong>Nie wiesz</strong> — wybierz akustyczną. To najbardziej uniwersalny instrument na start.</li>
      </ul>
      <p className={prose.p}>
        Jeśli wahasz się między akustyczną a elektryczną, przeczytaj też{" "}
        <Link href={articlePath(ARTICLES.electric)} className="underline">poradnik o nauce gry na gitarze elektrycznej</Link>.
      </p>
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <p className={prose.p}>
        Jeśli chcesz śpiewać i grać piosenki, wybierz akustyczną: ma stalowe struny, głośniejsze i jaśniejsze brzmienie.
        Klasyczna ma nylonowe struny, które mniej bolą palce, i szerszy gryf, więc lepiej pasuje do grania palcami i
        spokojniejszej muzyki. Dla większości dorosłych na start dobra jest akustyczna, a klasyczna, jeśli boisz się
        bólu palców.
      </p>
      <p className={prose.p}>
        Nie jesteś pewien wyboru?{" "}
        <Link href={BOOKING_HREF} className="underline">Zapisz się na listę oczekujących lub umów pierwszą lekcję</Link>
        {" "}i razem ocenimy Twoją gitarę.
      </p>
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <ArticleTable head={["Rodzaj", "Rozsądny budżet", "Uwagi"]} rows={budgets} caption="Ceny orientacyjne, nowe instrumenty, 2026" />
      <p className={prose.p}>
        Na start dobrze sprawdzają się modele marek takich jak Yamaha, Cort czy Harley Benton. Używana gitara z OLX też
        jest dobrym wyborem, jeśli obejrzysz ją przed zakupem — najlepiej z kimś, kto gra.
      </p>
      <InlineBookingCta />
      <h2 id={toc[4].id} className={articleH2}>{toc[4].title}</h2>
      <ol className={prose.ol}>
        <li>
          <strong>Wysokość strun nad gryfem (akcja).</strong> Na 12. progu struny nie powinny stać wyżej niż ok. 3 mm
          (akustyczna) czy 4 mm (klasyczna). Za wysokie struny to główna przyczyna bólu palców u początkujących.
        </li>
        <li><strong>Brzęczenie.</strong> Zagraj każdą strunę na kilku progach — nic nie powinno brzęczeć ani grzechotać.</li>
        <li><strong>Ostre końcówki progów.</strong> Przesuń dłonią po krawędzi gryfu — nie może drapać.</li>
        <li><strong>Strój.</strong> Nastrojona gitara powinna trzymać strój przez kilka minut grania.</li>
        <li>
          <strong>Ustawienie.</strong> Poproś w sklepie o ustawienie gitary (regulację gryfu i wysokości strun). W wielu
          sklepach muzycznych to niewielki koszt, a różnica w wygodzie jest ogromna.
        </li>
      </ol>
      <h2 id={toc[5].id} className={articleH2}>{toc[5].title}</h2>
      <ul className={prose.ul}>
        <li><strong>Najtańszych zestawów z marketu</strong> — gitara „za 200 zł z pokrowcem i stroikiem” często nie stroi.</li>
        <li><strong>Kupowania „na zapas”</strong> drogiego instrumentu, zanim wiesz, co lubisz grać.</li>
        <li><strong>Gitary 3/4 „bo łatwiejsza”</strong> — dla dorosłego jest po prostu za mała.</li>
        <li><strong>Kupowania w ciemno przez internet</strong> bez możliwości zwrotu, jeśli nie umiesz jeszcze ocenić gitary.</li>
      </ul>
      <p className={prose.p}>
        Na pierwszej lekcji możemy razem ocenić Twoją gitarę albo ustalić, jaką kupić w Twoim budżecie. Ile kosztują
        same lekcje, piszę w <Link href={articlePath(ARTICLES.prices)} className="underline">artykule o cenach</Link>.
      </p>
      <ArticleEndCta />
    </article>
  );
}

import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import { reviews } from "@/lib/content";
import type { FaqItem } from "@/lib/content";
import { site } from "@/lib/site";
import { ArticleFaq } from "./ArticleFaq";
import { ArticleEndCta, InlineBookingCta, articleH2, prose, type TocEntry } from "./ArticleParts";

/** Prawdziwa opinia dorosłego ucznia, który bał się, że „nie da rady”. */
const adultReview = reviews.find((review) => review.name === "Krzysztof");

/** Śródtytuły brzmią jak pytania z sekcji „Więcej pytań” w Google. */
export const adultsToc: TocEntry[] = [
  { id: "czy-po-40", title: "Czy w wieku 40 lat można nauczyć się grać na gitarze?" },
  { id: "po-50", title: "A po pięćdziesiątce?" },
  { id: "przewagi", title: "Przewagi dorosłych" },
  { id: "trudnosci", title: "Typowe trudności" },
  { id: "pierwszy-miesiac", title: "Jak zacząć: plan na pierwszy miesiąc" },
  { id: "pytania", title: "Najczęstsze pytania dorosłych" },
];

const adultsFaq: FaqItem[] = [
  {
    q: "Czy nauka gry na gitarze dla dorosłych ma sens po 40-tce?",
    a: "Nauka gry na gitarze dla dorosłych ma sens w każdym wieku, także po czterdziestce: liczy się regularność, nie wiek. Zacznij od krótkich codziennych ćwiczeń i prostych chwytów, a pierwsze efekty usłyszysz szybciej, niż się spodziewasz.",
  },
  {
    q: "Jak długo trwa nauka gry na gitarze dla dorosłych, zanim zagram pierwszą piosenkę?",
    a: `Nauka gry na gitarze dla dorosłych do pierwszej prostej piosenki zależy głównie od tego, ile ćwiczysz. Przy ${site.practiceMinutes} minutach dziennie i lekcji raz w tygodniu to kwestia pierwszych tygodni, a dokładniejszy plan znajdziesz w tekście o tym, ile trwa nauka.`,
  },
  {
    q: "Czy w nauce gry na gitarze dla dorosłych trzeba znać nuty?",
    a: "Nauka gry na gitarze dla dorosłych nie wymaga znajomości nut. Na start wystarczą chwyty i tabulatury, a nuty możesz dołożyć później, jeśli będziesz chciał czytać z kartki.",
  },
];

export function AdultsArticleBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        „Czy nie jest za późno?” — to pytanie słyszę od dorosłych częściej niż pytanie o cenę. Krótko: nie jest.
        Dorośli zaczynają naukę gry na gitarze po trzydziestce, czterdziestce, a nawet pięćdziesiątce — i grają swoje ulubione utwory.
        Wiek zmienia tylko to, jak warto się uczyć.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <p className={prose.p}>
        Tak. Do gry na gitarze nie potrzeba „dziecięcej plastyczności” — potrzeba regularności. Dłonie dorosłej osoby
        uczą się nowych ruchów przez powtarzanie, tak samo jak przy nauce pisania na klawiaturze czy jazdy na rowerze.
        Pierwsze tygodnie bywają niewygodne dla palców w każdym wieku.
      </p>
      {adultReview && (
        <blockquote className={prose.quote}>
          „{adultReview.text}”
          <footer className="mt-2 font-mono text-sm not-italic text-ink-muted">— {adultReview.name}, uczeń dorosły</footer>
        </blockquote>
      )}
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <p className={prose.p}>
        Też tak. Po pięćdziesiątce zwykle trzeba więcej cierpliwości dla palców i stawów, ale gra na gitarze nie wymaga
        siły ani szybkości. Pomaga gitara z cieńszymi strunami nisko nad gryfem, krótsze sesje (2 × 10 minut zamiast
        pół godziny) i repertuar, który dobrze znasz ze słuchu. Ból stawów albo drętwienie to sygnał do przerwy, a nie
        do zaciskania zębów.
      </p>
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <ul className={prose.ul}>
        <li><strong>Wiesz, czego chcesz.</strong> Grasz dla siebie, a nie dlatego, że ktoś zapisał Cię na zajęcia.</li>
        <li><strong>Szybciej rozumiesz teorię</strong> — skale i budowę akordów łatwiej połączyć z tym, co słyszysz.</li>
        <li><strong>Sam wybierasz repertuar</strong>, więc ćwiczysz utwory, które naprawdę chcesz zagrać.</li>
        <li><strong>Umiesz planować</strong> — 15 minut dziennie da się wpisać w najbardziej zajęty grafik.</li>
      </ul>
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <ul className={prose.ul}>
        <li><strong>Mało czasu</strong> — dlatego plan ćwiczeń musi być krótki i konkretny, a nie „ćwicz, ile możesz”.</li>
        <li><strong>Perfekcjonizm i wstyd</strong> przed błędami — na lekcjach 1:1 nikt nie patrzy, możesz się mylić.</li>
        <li><strong>Sztywniejsze dłonie na start</strong> — rozgrzewka i luźny nadgarstek rozwiązują większość problemów.</li>
      </ul>
      <InlineBookingCta />
      <h2 id={toc[4].id} className={articleH2}>{toc[4].title}</h2>
      <ol className={prose.ol}>
        <li>
          <strong>Gitara, która nie walczy z Tobą.</strong> Nie musi być droga, ale nie kupuj zabawki. Ważne, żeby struny
          były nisko nad gryfem — w sklepie muzycznym możesz poprosić o ustawienie.
        </li>
        <li><strong>15 minut dziennie</strong>, najlepiej o stałej porze — zamiast godziny w weekend.</li>
        <li><strong>3–5 podstawowych chwytów i jedna piosenka</strong>, którą naprawdę lubisz, jako cel na miesiąc.</li>
        <li>
          <strong>Lekcja raz w tygodniu</strong> z nauczycielem, który poprawi technikę i ułoży plan pod Twój grafik.
        </li>
      </ol>
      <p className={prose.p}>
        Ile to wszystko trwa, opisuję w tekście{" "}
        <Link href={articlePath(ARTICLES.duration)} className="underline">ile trwa nauka gry na gitarze</Link>, a
        ceny lekcji w Warszawie porównuję w{" "}
        <Link href={articlePath(ARTICLES.prices)} className="underline">artykule o cenach</Link>. U mnie lekcja
        trwa pełną godzinę ({site.prices.single} zł), {site.districtLocative}. Szczegóły
        znajdziesz na stronie{" "}
        <Link href="/" className="underline">lekcje gitary dla dorosłych na Pradze-Północ</Link>.
      </p>
      <ArticleFaq id={toc[5].id} title={toc[5].title} items={adultsFaq} />
      <ArticleEndCta />
    </article>
  );
}

import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import { ArticleEndCta, InlineBookingCta, articleH2, prose, type TocEntry } from "./ArticleParts";
import { ArticleTable } from "./ArticleTable";

export const practiceToc: TocEntry[] = [
  { id: "ile-dziennie", title: "Ile ćwiczyć na gitarze dziennie?" },
  { id: "plan-20-minut", title: "Plan na 20 minut" },
  { id: "tydzien", title: "Jak rozłożyć ćwiczenia w tygodniu" },
  { id: "nawyk", title: "Jak nie wypaść z rytmu" },
  { id: "czego-nie-robic", title: "Czego nie robić" },
];

const plan = [
  ["3 min", "Strojenie i rozgrzewka", "Kilka spokojnych ruchów palcami po gryfie, luźny nadgarstek."],
  ["5 min", "Zmiany chwytów", "Dwa akordy, które sprawiają problem — przekładanie w kółko przez minutę, kilka serii."],
  ["5 min", "Rytm", "Bicie z metronomem albo z nagraniem, wolno i równo."],
  ["7 min", "Piosenka", "Granie całego utworu od początku do końca — to nagroda i sprawdzian."],
];

export function PracticeArticleBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        Praca, dojazdy, dom — dorosły rzadko ma wolną godzinę dziennie na gitarę. Na szczęście nie potrzebuje jej.
        Postępy zależą bardziej od regularności niż od liczby godzin, a dobrze zaplanowane 20 minut daje więcej niż
        godzina „pogrywania” bez celu.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <p className={prose.p}>
        <strong>15–20 minut dziennie, 5 dni w tygodniu.</strong> To wystarczy, żeby po kilku tygodniach płynnie zmieniać
        podstawowe chwyty, a po kilku miesiącach grać całe piosenki. Krótkie, codzienne sesje działają lepiej niż jedna
        długa w weekend: palce i pamięć ruchowa potrzebują częstego powtarzania, a opuszki palców hartują się
        stopniowo i bolą mniej niż po jednej długiej sesji.
      </p>
      <p className={prose.p}>
        Jeśli masz więcej czasu — świetnie, ale powyżej 45 minut bez przerwy uwaga spada, a dłoń się męczy. Wtedy lepiej
        podzielić czas na dwie sesje.
      </p>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <ArticleTable head={["Czas", "Co", "Jak"]} rows={plan} />
      <p className={prose.p}>
        Najważniejsza zasada: <strong>zawsze kończ piosenką</strong>. Ćwiczenia techniczne są potrzebne, ale to granie
        muzyki sprawia, że jutro znowu sięgniesz po gitarę.
      </p>
      <InlineBookingCta />
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <ul className={prose.ul}>
        <li><strong>Poniedziałek–piątek:</strong> plan 20-minutowy, najlepiej o stałej porze (np. zaraz po pracy).</li>
        <li><strong>Jeden dzień w weekend:</strong> dłuższe granie dla przyjemności — nowe piosenki, granie z nagraniami.</li>
        <li><strong>Jeden dzień wolny</strong> — dłonie też potrzebują odpoczynku.</li>
        <li>
          <strong>Lekcja raz w tygodniu</strong> ustala, co ćwiczysz przez kolejne dni. U mnie po każdej lekcji dostajesz
          notatkę w aplikacji Strummy: co było na lekcji i co ćwiczyć.
        </li>
      </ul>
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <ul className={prose.ul}>
        <li><strong>Gitara na statywie, nie w pokrowcu.</strong> Jeśli trzeba ją wyjmować, łatwiej odpuścić.</li>
        <li><strong>Plan minimum na złe dni:</strong> 5 minut i jedna piosenka. Ważne, żeby nie przerywać serii.</li>
        <li><strong>Nagrywaj się telefonem raz w miesiącu.</strong> Postęp z dnia na dzień jest niewidoczny, z miesiąca na miesiąc — bardzo.</li>
        <li><strong>Konkretny cel</strong>, np. „zagram tę piosenkę na urodzinach brata” zamiast „nauczę się grać”.</li>
      </ul>
      <h2 id={toc[4].id} className={articleH2}>{toc[4].title}</h2>
      <ul className={prose.ul}>
        <li><strong>Granie tylko tego, co już umiesz</strong> — przyjemne, ale nie rozwija.</li>
        <li><strong>Ćwiczenie za szybko</strong> — utrwalasz błędy. Zwolnij do tempa, w którym grasz czysto.</li>
        <li><strong>Ćwiczenie z bólem</strong> nadgarstka albo przedramienia — to sygnał do przerwy i do poprawy ułożenia dłoni.</li>
        <li><strong>Nadrabianie tygodnia w niedzielę</strong> — trzy godziny naraz nie zastąpią pięciu krótkich sesji.</li>
      </ul>
      <p className={prose.p}>
        Jak to przekłada się na tempo nauki, opisuję w tekście{" "}
        <Link href={articlePath(ARTICLES.duration)} className="underline">ile trwa nauka gry na gitarze</Link>.
      </p>
      <ArticleEndCta />
    </article>
  );
}

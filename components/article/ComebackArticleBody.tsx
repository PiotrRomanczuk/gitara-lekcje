import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import { ArticleEndCta, InlineBookingCta, articleH2, prose, type TocEntry } from "./ArticleParts";
import { ArticleTable } from "./ArticleTable";

export const comebackToc: TocEntry[] = [
  { id: "co-zostaje", title: "Co zostaje po latach przerwy" },
  { id: "przeglad-gitary", title: "Zanim zagrasz: przegląd gitary" },
  { id: "plan-powrotu", title: "Pierwsze dwa tygodnie: plan powrotu" },
  { id: "pulapki", title: "Najczęstsze pułapki przy powrocie" },
  { id: "lekcje", title: "Kiedy warto wziąć kilka lekcji" },
];

const plan = [
  ["Dni 1–3", "10 minut dziennie", "Strojenie, chwyty, które pamiętasz, jedna łatwa piosenka. Bez forsowania palców."],
  ["Dni 4–7", "15 minut dziennie", "Zmiany chwytów w wolnym tempie, piosenki z dawnego repertuaru."],
  ["Tydzień 2", "15–20 minut dziennie", "Bicie z metronomem, pierwsze barré, jedna nowa piosenka."],
  ["Potem", "Plan jak dla regularnej nauki", "Nowy cel: utwór, technika albo styl, którego wcześniej nie grałeś."],
];

export function ComebackArticleBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        Gitara z liceum albo ze studiów od lat stoi w szafie. Praca, przeprowadzki, dzieci — granie zeszło na dalszy
        plan. Teraz wraca ochota, a razem z nią obawa: czy cokolwiek zostało i czy nie trzeba zaczynać od zera? Prawie
        nigdy nie trzeba. Powrót idzie dużo szybciej niż pierwsza nauka, jeśli dobrze go zaplanujesz.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <p className={prose.p}>
        Pamięć ruchowa jest trwała. Kształty chwytów, kierunek bicia i ogólne poczucie gryfu wracają zwykle po kilku
        dniach grania. Gorzej z tym, co wymaga kondycji dłoni:
      </p>
      <ul className={prose.ul}>
        <li><strong>Zrogowacenia na opuszkach zniknęły</strong> — przez pierwsze dni palce znowu będą boleć.</li>
        <li><strong>Szybkość i płynność zmian chwytów</strong> spadają, zwłaszcza przy barré.</li>
        <li><strong>Repertuar</strong> pamiętasz fragmentami: refren tak, zwrotkę i przejścia już nie.</li>
        <li><strong>Wytrzymałość dłoni</strong> — po 20 minutach ręka jest zmęczona, choć kiedyś grałeś godzinami.</li>
      </ul>
      <p className={prose.p}>
        To wszystko odbudowuje się w tygodnie, nie w miesiące. Jak przejść przez ból opuszków, opisuję w artykule{" "}
        <Link href={articlePath(ARTICLES.fingerPain)} className="underline">ból palców przy nauce gitary</Link>.
      </p>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <p className={prose.p}>
        Gitara, która latami stała w szafie albo na strychu, rzadko jest w formie. Zanim uznasz, że „ręce zapomniały”,
        sprawdź instrument:
      </p>
      <ul className={prose.ul}>
        <li><strong>Nowe struny.</strong> Stare są matowe, nie trzymają stroju i trudniej je docisnąć. To pierwszy i najtańszy krok.</li>
        <li>
          <strong>Wysokość strun.</strong> Drewno pracuje przy zmianach wilgotności, gryf mógł się wygiąć. Jeśli struny
          stoją wysoko nad gryfem, ustawienie gitary u lutnika zrobi większą różnicę niż tydzień ćwiczeń.
        </li>
        <li><strong>Pęknięcia i odklejony mostek</strong> na gitarze akustycznej — to też sprawa dla lutnika.</li>
        <li>
          <strong>Elektronika.</strong> W gitarze elektrycznej trzeszczące potencjometry często wystarczy przeczyścić;
          w elektroakustyku wymień baterię.
        </li>
      </ul>
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <ArticleTable head={["Kiedy", "Ile", "Co grać"]} rows={plan} />
      <p className={prose.p}>
        Zacznij od tego, co znasz, bo szybki sukces daje motywację na kolejne dni. Krótkie sesje chronią palce i
        nadgarstek, które po przerwie nie są gotowe na godzinę grania. Więcej o rozkładaniu ćwiczeń przy pracy na
        etacie znajdziesz w tekście{" "}
        <Link href={articlePath(ARTICLES.practice)} className="underline">ile ćwiczyć na gitarze dziennie</Link>.
      </p>
      <InlineBookingCta />
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <ul className={prose.ul}>
        <li>
          <strong>Granie w dawnym tempie.</strong> Głowa pamięta, jak szybko grałeś, dłoń jeszcze nie. Zwolnij — utrwalisz
          czyste granie zamiast pośpiechu.
        </li>
        <li><strong>Porównywanie się z sobą sprzed lat.</strong> Liczy się postęp z tygodnia na tydzień, nie poziom z liceum.</li>
        <li>
          <strong>Powrót starych nawyków.</strong> Kciuk wysoko nad gryfem, zaciśnięta dłoń, bicie z nadgarstka „na
          sztywno” — przerwa to dobry moment, żeby je poprawić, zanim znowu się utrwalą.
        </li>
        <li>
          <strong>Tylko stary repertuar.</strong> Przyjemny na start, ale po dwóch tygodniach przestaje rozwijać. Dodaj nowe
          piosenki — pomysły są w artykule{" "}
          <Link href={articlePath(ARTICLES.songs)} className="underline">łatwe piosenki na gitarę</Link>.
        </li>
      </ul>
      <h2 id={toc[4].id} className={articleH2}>{toc[4].title}</h2>
      <p className={prose.p}>
        Wiele osób po przerwie wraca dokładnie do miejsca, w którym utknęło: do chwytu F, do rytmu, który „nie siedzi”, albo
        do grania wciąż tych samych pięciu piosenek. Kilka lekcji pomaga to przełamać:
      </p>
      <ul className={prose.ul}>
        <li>na pierwszej lekcji sprawdzam, co zostało, i układamy plan pod Twój cel;</li>
        <li>poprawiamy nawyki, których samemu nie widać — ułożenie dłoni, postawę, rytm;</li>
        <li>dostajesz konkretne ćwiczenia na tydzień i notatkę z każdej lekcji w aplikacji Strummy.</li>
      </ul>
      <p className={prose.p}>
        Jeśli zatrzymałeś się kiedyś na barré, zacznij od tekstu{" "}
        <Link href={articlePath(ARTICLES.chordF)} className="underline">chwyt F na gitarze</Link>.
      </p>
      <ArticleEndCta />
    </article>
  );
}

import { site } from "@/lib/site";
import { ArticleEndCta, InlineBookingCta, articleH2, type TocEntry } from "./ArticleParts";

/** Dane rynkowe ze stron Superprof, BUKI i e-korepetycje — stan na październik 2026. */
const priceRows = [
  ["Nauczyciel prywatny, Warszawa", "50–150 zł, średnio ok. 90–95 zł", "60 min"],
  ["Korepetytorzy, cała Polska", "40–250 zł, najczęściej 80–150 zł", "45–60 min"],
  ["Nagrany kurs online", "ok. 800–1000 zł jednorazowo", "cały kurs"],
  [`Lekcja u mnie (${site.district})`, `${site.prices.single} zł`, `${site.prices.lessonMinutes} min`],
];

const sources = [
  { href: "https://www.superprof.pl/lekcje/gitara/warszawa/", label: "Superprof — lekcje gitary, Warszawa" },
  { href: "https://buki.org.pl/korepetycje/gra-na-gitarze/warszawa/", label: "BUKI — lekcje gry na gitarze, Warszawa" },
  { href: "https://www.e-korepetycje.net/muzyka,gitara", label: "e-korepetycje — nauka gry na gitarze" },
  { href: "https://akademiamuzyki.pl/gop/", label: "Akademia Muzyki — kurs Gitara Od Podstaw" },
];

const th = "px-3 py-2.5 font-mono text-[13px] font-medium uppercase";
const p = "mt-0 mb-4 text-pretty";
const list = "mt-0 mb-6 flex flex-col gap-2 pl-[22px]";

export function PriceArticleBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className="min-w-0 max-w-[700px] text-[clamp(17px,1.3vw,19px)] leading-[1.75] desk:flex-[1_1_560px]">
      <p className={p}>
        Ceny lekcji gitary w {site.cityLocative} różnią się nawet trzykrotnie. Zależą od długości lekcji, doświadczenia
        nauczyciela i tego, co dostajesz poza samą godziną zajęć. Poniżej zebrałem aktualne stawki z największych
        serwisów z korepetycjami.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <div className="mb-4 overflow-x-auto">
        <table className="w-full min-w-[460px] border-collapse text-base leading-[1.4]">
          <thead>
            <tr className="border-b-2 border-ink text-left">
              <th className={`${th} pl-0`}>Forma</th>
              <th className={th}>Cena</th>
              <th className={`${th} pr-0`}>Za</th>
            </tr>
          </thead>
          <tbody>
            {priceRows.map(([form, price, time]) => (
              <tr key={form} className="border-b border-line">
                <td className="py-3 pr-3">{form}</td>
                <td className="p-3">{price}</td>
                <td className="py-3 pl-3">{time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={p}>
        Na Superprof średnia stawka w Warszawie to 94 zł za godzinę, na BUKI — 90 zł, i taką cenę wybiera tam ponad
        60% uczniów. Lekcje gitary basowej są zwykle nieco droższe (średnio ok. 108 zł).
      </p>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <ul className={`${list} list-disc`}>
        <li>
          <strong>Długość lekcji.</strong> 120 zł za 45 minut to 2,67 zł za minutę, a 120 zł za pełną godzinę zegarową —
          2 zł. Zawsze pytaj, ile trwa lekcja.
        </li>
        <li><strong>Doświadczenie i wykształcenie</strong> nauczyciela — szkoła muzyczna, scena, lata uczenia.</li>
        <li><strong>Dojazd.</strong> Nauczyciel przyjeżdżający do ucznia zwykle dolicza koszt dojazdu.</li>
        <li><strong>Pakiet</strong> ze stałym terminem zamiast pojedynczych lekcji.</li>
        <li><strong>Co poza lekcją:</strong> materiały, tabulatury, notatki, kontakt między zajęciami.</li>
      </ul>
      <InlineBookingCta />
      <h2 id={toc[2].id} className={articleH2}>Lekcje online czy stacjonarne?</h2>
      <p className={p}>
        Nagrany kurs online jest najtańszy w przeliczeniu na godzinę, ale nikt nie poprawi Ci ułożenia dłoni ani
        postawy. Dla początkujących lekcje stacjonarne dają najwięcej: błędy widać od razu, zanim zamienią się w
        nawyki. Online sprawdza się lepiej u osób, które już grają i potrzebują konkretnego materiału.
      </p>
      <blockquote className="my-8 border-l-4 border-accent pl-5 text-[clamp(19px,1.6vw,22px)] leading-[1.55]">
        „Staram się tworzyć atmosferę sprzyjającą nauce — kreatywne metody zamiast stresującej presji.”
      </blockquote>
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <ol className={`${list} list-decimal`}>
        <li>Sprawdź, czy cena jest za 45, czy za 60 minut.</li>
        <li>Zacznij od jednej lekcji, zanim kupisz pakiet.</li>
        <li>Zapytaj o zasady odwoływania lekcji.</li>
        <li>Przeczytaj opinie innych uczniów.</li>
      </ol>
      <p className="mt-8 mb-10 text-sm leading-relaxed text-ink-muted">
        Źródła (stan na październik 2026):{" "}
        {sources.map((source, i) => (
          <span key={source.href}>
            <a href={source.href} rel="nofollow noopener" className="underline">{source.label}</a>
            {i < sources.length - 1 ? " · " : "."}
          </span>
        ))}
      </p>
      <ArticleEndCta />
    </article>
  );
}

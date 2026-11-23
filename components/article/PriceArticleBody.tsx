import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import type { FaqItem } from "@/lib/content";
import { ScrollRegion } from "@/components/ui/ScrollRegion";
import { site } from "@/lib/site";
import { ArticleFaq } from "./ArticleFaq";
import { ArticleEndCta, InlineBookingCta, articleH2, prose, type TocEntry } from "./ArticleParts";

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

/** Śródtytuły brzmią jak pytania z sekcji „Więcej pytań” w Google. */
export const pricesToc: TocEntry[] = [
  { id: "srednie-ceny", title: "Średnie ceny w Warszawie" },
  { id: "od-czego-zalezy", title: "Od czego zależy cena" },
  { id: "online-czy-stacjonarnie", title: "Online czy stacjonarnie?" },
  { id: "jak-nie-przeplacic", title: "Jak nie przepłacić" },
  { id: "pytania-o-cene", title: "Pytania o cenę lekcji" },
];

const { prices } = site;

const priceFaq: FaqItem[] = [
  {
    q: "Ile kosztuje lekcja gry na gitarze w Warszawie?",
    a: `Lekcja gry na gitarze w Warszawie kosztuje u nauczycieli prywatnych zwykle 50–150 zł za godzinę. U mnie ${prices.single} zł za ${prices.lessonMinutes} minut, stacjonarnie ${site.districtLocative}, przy metrze Szwedzka.`,
  },
  {
    q: "Ile kosztuje godzina nauki gry na gitarze i co wchodzi w cenę?",
    a: `Godzina nauki gry na gitarze u mnie to ${prices.single} zł za pełne ${prices.lessonMinutes} minut zegarowych. Pytaj zawsze, czy cena dotyczy 45, czy ${prices.lessonMinutes} minut, bo to zmienia stawkę za minutę.`,
  },
  {
    q: "Ile kosztuje nauka gry na gitarze w pakiecie miesięcznym?",
    a: `Pakiet 4 lekcji ze stałym terminem co tydzień kosztuje ${prices.monthly} zł miesięcznie i jest płatny z góry. Pojedynczą lekcję możesz też zarezerwować osobno za ${prices.single} zł, zanim zdecydujesz się na pakiet.`,
  },
];

export function PriceArticleBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        <strong>
          U mnie lekcja gitary w {site.cityLocative} kosztuje {prices.single} zł za {prices.lessonMinutes} minut
        </strong>{" "}
        — tyle płacisz u mnie {site.districtLocative}, a u innych nauczycieli stawki zaczynają się od ok. 50 zł i
        dochodzą do 150 zł. Ceny lekcji gitary w {site.cityLocative} różnią się nawet trzykrotnie. Zależą od długości lekcji, doświadczenia
        nauczyciela i tego, co dostajesz poza samą godziną zajęć. Poniżej zebrałem aktualne stawki z największych
        serwisów z korepetycjami.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <ScrollRegion label="Ceny lekcji gitary w Warszawie" className="mb-4">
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
      </ScrollRegion>
      <p className={prose.p}>
        Średnie stawki w Warszawie podawane przez Superprof i BUKI mieszczą się zwykle w przedziale 60–95 zł za
        godzinę; na BUKI ponad 60% uczniów wybiera lekcje za ok. 90 zł. Lekcje gitary basowej są zwykle nieco droższe.
        Mój pełny cennik z pakietem miesięcznym i warunkami gwarancji znajdziesz{" "}
        <Link href="/#cennik" className="underline">na stronie głównej</Link>. Więcej o zajęciach
        znajdziesz w opisie: <Link href="/" className="underline">lekcje gitary dla dorosłych na Pradze-Północ</Link>.
      </p>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <ul className={prose.ul}>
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
      <p className={prose.p}>
        Nagrany kurs online jest najtańszy w przeliczeniu na godzinę, ale nikt nie poprawi Ci ułożenia dłoni ani
        postawy. Dla początkujących lekcje stacjonarne dają najwięcej: błędy widać od razu, zanim zamienią się w
        nawyki. Online sprawdza się lepiej u osób, które już grają i potrzebują konkretnego materiału.
      </p>
      <blockquote className={prose.quote}>
        „Staram się tworzyć atmosferę sprzyjającą nauce — kreatywne metody zamiast stresującej presji.”
      </blockquote>
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <ol className={prose.ol}>
        <li>Sprawdź, czy cena jest za 45, czy za 60 minut.</li>
        <li>Zacznij od jednej lekcji, zanim kupisz pakiet.</li>
        <li>
          Policz koszt do celu, nie do lekcji: sprawdź,{" "}
          <Link href={articlePath(ARTICLES.duration)} className="underline">ile trwa nauka gry na gitarze</Link> do
          pierwszych piosenek, i pomnóż przez cenę — dopiero to porównuje oferty uczciwie.
        </li>
        <li>Zapytaj o zasady odwoływania lekcji.</li>
        <li>Przeczytaj opinie innych uczniów.</li>
      </ol>
      <ArticleFaq id={toc[4].id} title={toc[4].title} items={priceFaq} />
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

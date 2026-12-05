import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import { ScrollRegion } from "@/components/ui/ScrollRegion";
import { ArticleEndCta, InlineBookingCta, articleH2, prose, type TocEntry } from "./ArticleParts";

/** Orientacyjne etapy przy regularnych ćwiczeniach 15–20 minut dziennie. */
const stages = [
  { time: "Tydzień 1–4", goal: "Trzymanie gitary, strojenie, pierwsze chwyty (Em, Am, C, G, D) i proste bicie. Palce bolą — to normalne." },
  { time: "Miesiąc 2–3", goal: "Płynne zmiany chwytów w rytmie i pierwsze piosenki zagrane od początku do końca." },
  { time: "Miesiąc 4–6", goal: "Chwyty barré, kilka rodzajów bicia, podstawy fingerstyle'u, czytanie tabulatur." },
  { time: "Miesiąc 6–12", goal: "Kilkanaście piosenek w repertuarze, pierwsze solówki na skali pentatonicznej, granie z nagraniem." },
  { time: "Rok i dłużej", goal: "Granie ze słuchu, improwizacja, teoria w praktyce i własny styl — tu nauka już się nie kończy." },
];

const th = "px-3 py-2.5 font-mono text-[13px] font-medium uppercase";

/** Śródtytuły brzmią jak pytania z sekcji „Więcej pytań” w Google. */
export const durationToc: TocEntry[] = [
  { id: "plan-nauki", title: "Plan nauki: od zera do roku" },
  { id: "co-przyspiesza", title: "Co przyspiesza naukę" },
  { id: "co-spowalnia", title: "Co ją spowalnia" },
  { id: "jaka-gitara", title: "Czy rodzaj gitary ma znaczenie?" },
];

export function DurationArticleBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        To najczęstsze pytanie na pierwszej lekcji. Uczciwa odpowiedź brzmi: pierwszą prostą piosenkę zagrasz po
        kilku tygodniach, swobodnie akompaniować będziesz po kilku miesiącach, a solidny poziom to zwykle rok–dwa
        regularnej pracy. Wszystko zależy od tego, jak często ćwiczysz — nie od talentu.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <p className={prose.p}>
        Poniższe etapy są orientacyjne i zakładają ćwiczenie 15–20 minut dziennie. Przy ćwiczeniu raz w tygodniu każdy
        etap potrwa dwa–trzy razy dłużej.
      </p>
      <ScrollRegion label="Etapy nauki gry na gitarze">
        <table className="w-full min-w-[460px] border-collapse text-base leading-[1.5]">
          <thead>
            <tr className="border-b-2 border-ink text-left">
              <th className={`${th} w-36 pl-0`}>Kiedy</th>
              <th className={`${th} pr-0`}>Co umiesz</th>
            </tr>
          </thead>
          <tbody>
            {stages.map((stage) => (
              <tr key={stage.time} className="border-b border-line align-top">
                <td className="py-3 pr-3 font-semibold">{stage.time}</td>
                <td className="py-3 pl-3">{stage.goal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollRegion>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <ul className={prose.ul}>
        <li>
          <strong>Regularność zamiast maratonów.</strong> 15 minut codziennie daje więcej niż dwie godziny raz w tygodniu
          — dłonie uczą się przez powtarzanie, a nie przez długość sesji.
        </li>
        <li>
          <strong>Utwory, które lubisz.</strong> Ćwiczenia techniczne wplecione w ulubione piosenki nie nudzą się tak
          szybko, więc ćwiczysz dłużej.
        </li>
        <li>
          <strong>Ktoś, kto poprawia technikę.</strong> Napięta dłoń czy zły kciuk to nawyki, które później trzeba
          oduczać. Nauczyciel wyłapuje je na pierwszych lekcjach.
        </li>
        <li><strong>Metronom i nagrywanie się</strong> — od razu słychać, co jeszcze nie siedzi.</li>
      </ul>
      <InlineBookingCta />
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <ul className={prose.ul}>
        <li><strong>Przerwy</strong> dłuższe niż kilka dni — część wypracowanej sprawności trzeba odbudowywać.</li>
        <li><strong>Za trudny repertuar</strong> na start — frustracja zabija motywację szybciej niż brak czasu.</li>
        <li>
          <strong>Ból opuszek</strong> w pierwszych tygodniach. To normalne: opuszki bolą najmocniej przez pierwsze 2–3 tygodnie;
          po 4–6 tygodniach regularnego grania ból zwykle znika.
        </li>
        <li><strong>Źle ustawiona gitara</strong> — zbyt wysoko zawieszone struny utrudniają każdy chwyt.</li>
      </ul>
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <p className={prose.p}>
        Na <strong>gitarze elektrycznej</strong> struny są cieńsze, więc chwyty są łatwiejsze dla palców na początku.
        <strong> Gitara klasyczna</strong> ma miękkie, nylonowe struny i szeroki gryf — dobra do nauki techniki
        palcowej. <strong>Akustyczna</strong> ze strunami metalowymi wymaga na początku najwięcej siły, ale najszybciej
        pozwala grać piosenki przy ognisku. Najlepsza jest ta, na której chcesz grać muzykę, którą lubisz.
      </p>
      <p className={prose.p}>
        Jeśli zaczynasz jako dorosły, zajrzyj też do tekstu{" "}
        <Link href={articlePath(ARTICLES.adults)} className="underline">o nauce gry na gitarze dla dorosłych</Link>.
      </p>
      <ArticleEndCta />
    </article>
  );
}

import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import { ArticleEndCta, InlineBookingCta, articleH2, prose, type TocEntry } from "./ArticleParts";
import { ArticleTable } from "./ArticleTable";

export const fingerPainToc: TocEntry[] = [
  { id: "dlaczego-bola", title: "Dlaczego bolą opuszki palców" },
  { id: "ile-trwa", title: "Ile trwa ból palców" },
  { id: "co-pomaga", title: "Co pomaga" },
  { id: "czego-nie-robic", title: "Czego nie robić" },
  { id: "sygnal-ostrzegawczy", title: "Kiedy ból to sygnał ostrzegawczy" },
];

const timeline = [
  ["Tydzień 1", "Opuszki tkliwe po każdej sesji, czasem ślady strun na skórze."],
  ["Tydzień 2–3", "Skóra twardnieje, może się lekko łuszczyć. Ból słabnie i szybciej mija."],
  ["Tydzień 4–6", "U większości osób zrogowacenia są gotowe — granie przestaje boleć."],
  ["Po przerwie", "Zrogowacenia znikają po kilku tygodniach bez grania, ale odbudowują się szybciej niż za pierwszym razem."],
];

export function FingerPainArticleBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        Po pierwszym tygodniu nauki prawie każdy zadaje to samo pytanie: czy to normalne, że tak bolą palce? Tak. Ból
        opuszków lewej ręki to etap, przez który przechodzi każdy gitarzysta. Da się go jednak skrócić i złagodzić,
        a niektórych rodzajów bólu nie wolno ignorować.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <p className={prose.p}>
        Dociskając strunę, opierasz cały nacisk na małym fragmencie skóry, a struna — zwłaszcza stalowa w gitarze
        akustycznej — jest cienka i twarda. Skóra reaguje tak samo jak dłonie przy pracy w ogrodzie: najpierw boli, potem
        twardnieje. Te zgrubienia na opuszkach to zrogowacenia, które gitarzyści mają przez całe życie.
      </p>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <ArticleTable head={["Kiedy", "Co się dzieje"]} rows={timeline} />
      <p className={prose.p}>
        Czas zależy głównie od regularności. Codzienne 15–20 minut hartuje opuszki szybciej niż dwie długie sesje w
        tygodniu, po których palce bolą przez kilka dni.
      </p>
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <ul className={prose.ul}>
        <li>
          <strong>Krótko i często.</strong> Kilka sesji po 10–15 minut zamiast jednej godzinnej. Przerwij, zanim ból
          stanie się ostry.
        </li>
        <li>
          <strong>Dociskaj tylko tyle, ile trzeba.</strong> Ćwiczenie: dociśnij strunę, aż zabrzmi czysto, a potem
          poluzuj nacisk do momentu, w którym zaczyna brzęczeć. Granica jest niżej, niż myślisz.
        </li>
        <li><strong>Palec tuż przy progu.</strong> Im bliżej metalowego progu, tym mniejszy nacisk wystarcza do czystego dźwięku.</li>
        <li>
          <strong>Cieńsze struny.</strong> W gitarze akustycznej zestaw „extra light” albo „custom light” jest dużo
          łagodniejszy dla palców niż standardowe struny fabryczne.
        </li>
        <li>
          <strong>Ustawienie gitary.</strong> Jeśli struny stoją wysoko nad gryfem, trzeba je mocniej dociskać. Lutnik
          obniży je w jedną wizytę.
        </li>
        <li>
          <strong>Gitara klasyczna albo elektryczna</strong> na start boli mniej: pierwsza ma miękkie nylonowe struny,
          druga cienkie stalowe. Porównanie jest w tekście{" "}
          <Link href={articlePath(ARTICLES.firstGuitar)} className="underline">jaka gitara na początek</Link>.
        </li>
      </ul>
      <InlineBookingCta />
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <ul className={prose.ul}>
        <li><strong>Nie graj na pęcherzach.</strong> Jeśli pojawi się pęcherz albo pęknięta skóra, zrób przerwę na kilka dni.</li>
        <li><strong>Nie zdrapuj ani nie spiłowuj zrogowaceń</strong> — to Twoja naturalna ochrona.</li>
        <li><strong>Nie ćwicz zaraz po długiej kąpieli.</strong> Rozmiękczona skóra boli bardziej i łatwiej się uszkadza.</li>
        <li><strong>Nie nadrabiaj tygodnia w jeden wieczór.</strong> Trzy godziny naraz to przepis na kilka dni bez grania.</li>
      </ul>
      <h2 id={toc[4].id} className={articleH2}>{toc[4].title}</h2>
      <p className={prose.p}>
        Ból opuszków jest niegroźny. Inaczej jest z bólem, który pojawia się w innych miejscach:
      </p>
      <ul className={prose.ul}>
        <li>ostry ból albo kłucie w <strong>nadgarstku</strong>;</li>
        <li>ból <strong>przedramienia</strong> lub stawów palców, który nie mija po odpoczynku;</li>
        <li><strong>drętwienie albo mrowienie</strong> palców.</li>
      </ul>
      <p className={prose.p}>
        To zwykle wynik złej postawy: zgiętego nadgarstka, kciuka ściskającego gryf, zbyt nisko zawieszonej gitary albo
        zaciskania dłoni. Przerwij granie, a jeśli objawy nie mijają, skonsultuj się z lekarzem lub fizjoterapeutą. Na
        lekcji od początku pilnuję ułożenia dłoni, bo złe nawyki trudniej później oduczyć. O tym, jak ćwiczyć bez
        przeciążania dłoni, piszę w artykule{" "}
        <Link href={articlePath(ARTICLES.practice)} className="underline">ile ćwiczyć na gitarze dziennie</Link>, a o
        najbardziej wymagającym chwycie w tekście{" "}
        <Link href={articlePath(ARTICLES.chordF)} className="underline">chwyt F na gitarze</Link>.
      </p>
      <ArticleEndCta />
    </article>
  );
}

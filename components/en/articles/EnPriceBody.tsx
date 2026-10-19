import Link from "next/link";
import { ArticleTable } from "@/components/article/ArticleTable";
import { articleH2, prose, type TocEntry } from "@/components/article/ArticleParts";
import { EN_ARTICLES, enArticlePath } from "@/lib/en-articles";
import { site } from "@/lib/site";
import { EnEndCta, EnInlineCta } from "../EnArticleParts";

/** Te same dane rynkowe co w wersji PL (Superprof, BUKI, e-korepetycje — październik 2026). */
const priceRows = [
  ["Private teacher, Warsaw", "50–150 PLN, typically about 90–95 PLN", "60 min"],
  ["Tutors, all of Poland", "40–250 PLN, mostly 80–150 PLN", "45–60 min"],
  ["Pre-recorded online course", "about 800–1,000 PLN one-off", "whole course"],
  [`A lesson with me (${site.district})`, `${site.prices.single} PLN`, `${site.prices.lessonMinutes} min`],
];

const sources = [
  { href: "https://www.superprof.pl/lekcje/gitara/warszawa/", label: "Superprof — guitar lessons, Warsaw" },
  { href: "https://buki.org.pl/korepetycje/gra-na-gitarze/warszawa/", label: "BUKI — guitar lessons, Warsaw" },
  { href: "https://www.e-korepetycje.net/muzyka,gitara", label: "e-korepetycje — guitar" },
];

export const enPricesToc: TocEntry[] = [
  { id: "average-prices", title: "Average prices in Warsaw" },
  { id: "what-changes-the-price", title: "What changes the price" },
  { id: "lessons-in-english", title: "Lessons in English: what to check" },
  { id: "dont-overpay", title: "How not to overpay" },
];

export function EnPriceBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        Guitar lesson prices in Warsaw vary up to three times. They depend on the length of the lesson, the teacher&apos;s
        experience and what you get beyond the hour itself. Below are current rates from the largest Polish tutoring
        sites, converted into the questions people moving to Warsaw usually ask.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <ArticleTable head={["Option", "Price", "Per"]} rows={priceRows} caption="Prices in Polish złoty (PLN), October 2026" />
      <p className={prose.p}>
        The average rates on Superprof and BUKI for Warsaw usually fall between 60 and 95 PLN per hour; on BUKI over 60%
        of students choose lessons at about 90 PLN. Bass guitar lessons tend to cost a little more. My full price list,
        including the monthly plan and the results guarantee, is on the{" "}
        <Link href="/en#pricing" className="underline">English lessons page</Link>.
      </p>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <ul className={prose.ul}>
        <li>
          <strong>Lesson length.</strong> 120 PLN for 45 minutes is 2.67 PLN a minute; 120 PLN for a full hour is 2 PLN.
          Always ask how long the lesson is.
        </li>
        <li><strong>Experience and training</strong> — music school, stage experience, years of teaching.</li>
        <li><strong>Travel.</strong> Teachers who come to your home usually add the cost of getting there.</li>
        <li><strong>A package</strong> with a fixed weekly slot instead of single lessons.</li>
        <li><strong>What comes with it:</strong> materials, tabs, notes after the lesson, contact between lessons.</li>
      </ul>
      <EnInlineCta />
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <p className={prose.p}>
        Most listings on Polish tutoring sites are written in Polish, so it is easy to book a lesson and only then find out
        that the teacher prefers to explain in Polish. Before you pay, ask directly whether the whole lesson — explanations,
        music terms, the practice plan — can be in English.
      </p>
      <ul className={prose.ul}>
        <li><strong>Payment.</strong> Many teachers expect cash, a bank transfer or BLIK (a Polish mobile payment).</li>
        <li><strong>Cancellation rules.</strong> Ask how many hours before a lesson you can cancel without paying.</li>
        <li><strong>In person or online.</strong> For beginners, in-person lessons are worth it: a teacher fixes your hand position before it turns into a habit.</li>
      </ul>
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <ol className={prose.ol}>
        <li>Check whether the price is for 45 or 60 minutes.</li>
        <li>Start with one lesson before you buy a package.</li>
        <li>Compare the cost of reaching a goal (for example, your first songs), not the cost of one lesson.</li>
        <li>Ask about cancellation and payment methods.</li>
        <li>Read reviews from other students.</li>
      </ol>
      <p className={prose.p}>
        Still need an instrument? See{" "}
        <Link href={enArticlePath(EN_ARTICLES.firstGuitar)} className="underline">buying your first guitar in Warsaw</Link>.
      </p>
      <p className="mt-8 mb-10 text-sm leading-relaxed text-ink-muted">
        Sources (October 2026, in Polish):{" "}
        {sources.map((source, i) => (
          <span key={source.href}>
            <a href={source.href} rel="nofollow noopener" className="underline">{source.label}</a>
            {i < sources.length - 1 ? " · " : "."}
          </span>
        ))}
      </p>
      <EnEndCta />
    </article>
  );
}

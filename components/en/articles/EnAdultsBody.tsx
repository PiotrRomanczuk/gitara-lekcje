import Link from "next/link";
import { articleH2, prose, type TocEntry } from "@/components/article/ArticleParts";
import { EN_ARTICLES, enArticlePath } from "@/lib/en-articles";
import { site } from "@/lib/site";
import { EnEndCta, EnInlineCta } from "../EnArticleParts";

export const enAdultsToc: TocEntry[] = [
  { id: "at-40", title: "Can you learn guitar at 40?" },
  { id: "after-50", title: "And after 50?" },
  { id: "advantages", title: "What adults do better" },
  { id: "obstacles", title: "The usual obstacles" },
  { id: "first-month", title: "How to start: your first month" },
];

export function EnAdultsBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        “Isn&apos;t it too late?” — adults ask me this more often than they ask about the price. Short answer: no. People
        start learning guitar in their thirties, forties and fifties and end up playing the songs they love. Age only
        changes how it is worth learning.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <p className={prose.p}>
        Yes. Playing guitar doesn&apos;t need a child&apos;s brain — it needs regular practice. An adult&apos;s hands learn new
        movements through repetition, just like touch typing or riding a bike. The first weeks are uncomfortable for your
        fingers at any age.
      </p>
      <blockquote className={prose.quote}>
        “If it weren&apos;t for Piotr, I would probably never have got anywhere with classical guitar. I was always held back
        by ‘I can&apos;t do it, it&apos;s not for me’ and similar excuses.”
        <footer className="mt-2 font-mono text-sm not-italic text-ink-muted">— Krzysztof, adult student (translated from Polish, shortened)</footer>
      </blockquote>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <p className={prose.p}>
        Yes, too. After fifty you usually need more patience with your fingers and joints, but guitar doesn&apos;t demand
        strength or speed. It helps to have a guitar with lighter strings set low over the neck, shorter sessions (2 × 10
        minutes instead of half an hour) and songs you know well by ear. Joint pain or numbness is a signal to stop, not to
        push through.
      </p>
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <ul className={prose.ul}>
        <li><strong>You know what you want.</strong> You play for yourself, not because someone signed you up.</li>
        <li><strong>You understand theory faster</strong> — scales and chord shapes connect quickly with what you hear.</li>
        <li><strong>You choose the songs</strong>, so you practise music you actually want to play.</li>
        <li><strong>You can plan</strong> — 15 minutes a day fits into even a busy schedule.</li>
      </ul>
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <ul className={prose.ul}>
        <li><strong>Little time</strong> — so the practice plan has to be short and specific, not “practise as much as you can”.</li>
        <li><strong>Perfectionism and embarrassment</strong> — in one-to-one lessons nobody is watching, you can make mistakes.</li>
        <li><strong>Stiffer hands at first</strong> — a warm-up and a loose wrist solve most of it.</li>
        <li><strong>A new city and a new language</strong> — if you&apos;ve just moved to Warsaw, a weekly lesson is also a fixed point in the week that is just for you.</li>
      </ul>
      <EnInlineCta />
      <h2 id={toc[4].id} className={articleH2}>{toc[4].title}</h2>
      <ol className={prose.ol}>
        <li>
          <strong>A guitar that doesn&apos;t fight you.</strong> It needn&apos;t be expensive, but don&apos;t buy a toy — see{" "}
          <Link href={enArticlePath(EN_ARTICLES.firstGuitar)} className="underline">buying your first guitar in Warsaw</Link>.
        </li>
        <li><strong>15 minutes a day</strong>, ideally at the same time — instead of an hour at the weekend.</li>
        <li><strong>3–5 basic chords and one song</strong> you really like as your goal for the month.</li>
        <li><strong>A weekly lesson</strong> with a teacher who fixes your technique and plans around your schedule.</li>
      </ol>
      <p className={prose.p}>
        I compare lesson prices in Warsaw in{" "}
        <Link href={enArticlePath(EN_ARTICLES.prices)} className="underline">how much guitar lessons cost</Link>. With me a
        lesson is a full hour ({site.prices.single} PLN), in English, next to Metro M2 Szwedzka.
      </p>
      <EnEndCta />
    </article>
  );
}

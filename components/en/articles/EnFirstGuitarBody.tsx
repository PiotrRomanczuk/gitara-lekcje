import Link from "next/link";
import { ArticleTable } from "@/components/article/ArticleTable";
import { articleH2, prose, type TocEntry } from "@/components/article/ArticleParts";
import { EN_ARTICLES, enArticlePath } from "@/lib/en-articles";
import { EnEndCta, EnInlineCta } from "../EnArticleParts";

export const enFirstGuitarToc: TocEntry[] = [
  { id: "differences", title: "Acoustic, classical or electric?" },
  { id: "which-one", title: "Which one? Let the music decide" },
  { id: "budget", title: "What a beginner guitar costs in Poland" },
  { id: "in-the-shop", title: "How to check a guitar in a shop" },
  { id: "avoid", title: "What to avoid" },
];

const types = [
  ["Classical", "Nylon, soft", "Wide and flat", "Warm, mellow", "Easiest on fingers; classical, bossa nova, fingerstyle"],
  ["Acoustic", "Steel", "Narrower", "Loud, bright", "Campfire songs, pop, accompanying your singing"],
  ["Electric", "Steel, thin", "Narrowest", "Depends on the amp", "Rock, blues, metal; needs an amp or headphones"],
];

const budgets = [
  ["Classical", "about 400–900 PLN", "Enough for the first 1–2 years"],
  ["Acoustic", "about 700–1,500 PLN", "Below this, high string action is more common"],
  ["Electric + small amp", "about 1,200–2,200 PLN", "Guitar and headphone-friendly amp bought separately"],
];

export function EnFirstGuitarBody({ toc }: { toc: TocEntry[] }) {
  return (
    <article className={prose.article}>
      <p className={prose.p}>
        Adults starting out usually ask the same thing: which guitar to buy so you don&apos;t overpay and don&apos;t give up
        after two weeks. The good news: the type of guitar matters less than you think. What matters is that it is
        comfortable, stays in tune and suits the music you want to play.
      </p>
      <h2 id={toc[0].id} className={articleH2}>{toc[0].title}</h2>
      <ArticleTable head={["Guitar", "Strings", "Neck", "Sound", "Best for"]} rows={types} />
      <p className={prose.p}>
        All three in full 4/4 size are meant for adults. Smaller guitars (3/4, 1/2) are for children — an adult will feel
        cramped on them.
      </p>
      <h2 id={toc[1].id} className={articleH2}>{toc[1].title}</h2>
      <ul className={prose.ul}>
        <li><strong>You want to sing along and play songs</strong> — acoustic.</li>
        <li><strong>You listen to rock, blues or metal</strong> — electric. Thin strings set low over the neck are the easiest to press down.</li>
        <li><strong>You like a classical sound or want to play with your fingers</strong> — classical.</li>
        <li><strong>You don&apos;t know yet</strong> — acoustic, the most versatile choice to start with.</li>
      </ul>
      <h2 id={toc[2].id} className={articleH2}>{toc[2].title}</h2>
      <ArticleTable head={["Type", "Sensible budget", "Notes"]} rows={budgets} caption="Rough prices for new instruments in Poland, 2026" />
      <p className={prose.p}>
        Brands such as Yamaha, Cort and Harley Benton make good starter models and are easy to find in Polish music shops.
        In Warsaw you can also buy second-hand on OLX, the main Polish classifieds site — listings are in Polish, so it helps
        to bring someone who plays (and, ideally, speaks Polish) to check the guitar before you pay.
      </p>
      <p className={prose.p}>
        Moving to Warsaw for a year or two? Weigh the cost of shipping or flying with your own guitar against buying a
        decent starter here and selling it on OLX when you leave.
      </p>
      <EnInlineCta />
      <h2 id={toc[3].id} className={articleH2}>{toc[3].title}</h2>
      <ol className={prose.ol}>
        <li>
          <strong>String height (action).</strong> At the 12th fret, strings should sit no higher than about 3 mm
          (acoustic) or 4 mm (classical). High action is the main reason beginners&apos; fingers hurt.
        </li>
        <li><strong>Buzzing.</strong> Play every string on a few frets — nothing should buzz or rattle.</li>
        <li><strong>Sharp fret ends.</strong> Run your hand along the edge of the neck — it must not scratch.</li>
        <li><strong>Tuning.</strong> A tuned guitar should stay in tune for a few minutes of playing.</li>
        <li><strong>Setup.</strong> Ask the shop for a setup (neck and string height adjustment). It is usually a small cost and makes a big difference.</li>
      </ol>
      <h2 id={toc[4].id} className={articleH2}>{toc[4].title}</h2>
      <ul className={prose.ul}>
        <li><strong>The cheapest supermarket bundles</strong> — a “200 PLN guitar with case and tuner” often won&apos;t stay in tune.</li>
        <li><strong>Buying an expensive guitar “for later”</strong> before you know what you like to play.</li>
        <li><strong>A 3/4 guitar “because it&apos;s easier”</strong> — for an adult it is simply too small.</li>
        <li><strong>Buying online without a return option</strong> while you can&apos;t judge a guitar yet.</li>
      </ul>
      <p className={prose.p}>
        At your first lesson we can check your guitar together or decide what to buy within your budget. For lesson prices,
        see <Link href={enArticlePath(EN_ARTICLES.prices)} className="underline">how much guitar lessons cost in Warsaw</Link>.
      </p>
      <EnEndCta />
    </article>
  );
}

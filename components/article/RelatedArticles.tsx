import Link from "next/link";
import { articleList, articlePath } from "@/lib/articles";
import { label } from "@/lib/ui";

type Props = { currentSlug?: string; heading?: string; limit?: number };

/** Kolejne artykuły z listy (z zawinięciem), więc każdy tekst linkuje do innych — linkowanie wewnętrzne pod SEO. */
function nextArticles(currentSlug: string | undefined, limit: number) {
  const start = articleList.findIndex((article) => article.slug === currentSlug) + 1;
  const rotated = [...articleList.slice(start), ...articleList.slice(0, start)];
  return rotated.filter((article) => article.slug !== currentSlug).slice(0, limit);
}

export function RelatedArticles({ currentSlug, heading = "Czytaj dalej", limit = 4 }: Props) {
  return (
    <nav aria-label={heading} className="mt-12 flex flex-col gap-3">
      <span className={`${label} text-xs text-ink-muted`}>{heading}</span>
      <ul className="m-0 flex list-none flex-col border-t-2 border-ink p-0">
        {nextArticles(currentSlug, limit).map((article) => (
          <li key={article.slug} className="border-b border-line">
            <Link
              href={articlePath(article)}
              className="flex min-h-14 items-center justify-between gap-4 py-3 text-[17px] font-semibold no-underline"
            >
              {article.title}
              <span aria-hidden="true" className="font-mono text-accent">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

import Link from "next/link";
import { articleList, articlePath } from "@/lib/articles";
import { label } from "@/lib/ui";

type Props = { currentSlug?: string; heading?: string };

/** Linki do pozostałych artykułów poradnika (linkowanie wewnętrzne pod SEO). */
export function RelatedArticles({ currentSlug, heading = "Czytaj dalej" }: Props) {
  const others = articleList.filter((article) => article.slug !== currentSlug);
  return (
    <nav aria-label={heading} className="mt-12 flex flex-col gap-3">
      <span className={`${label} text-xs text-ink-muted`}>{heading}</span>
      <ul className="m-0 flex list-none flex-col border-t-2 border-ink p-0">
        {others.map((article) => (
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

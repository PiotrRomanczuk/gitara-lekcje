import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { preLessonPath, preLessons } from "@/lib/pre-lessons";
import { card } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Przed pierwszą lekcją",
  description: "Lekcja wstępna dla zapisanych uczniów — wybierz swój poziom.",
  robots: { index: false, follow: false },
};

/** Wybór poziomu, gdy ktoś trafi tu bez linku z maila albo chce zajrzeć do innego poziomu. */
export default function PreLessonsIndexPage() {
  return (
    <>
      <Header variant="article" />
      <main className="container-page flex max-w-[960px] flex-col gap-8 pt-[clamp(24px,4vw,56px)] pb-[clamp(56px,8vw,112px)]">
        <h1 className="m-0 font-display text-[clamp(44px,6vw,80px)] leading-[0.92] font-black uppercase">
          Przed pierwszą lekcją
        </h1>
        <p className="m-0 max-w-[640px] text-lg text-ink-muted">
          Wybierz poziom, który najlepiej Cię opisuje. Każda lekcja wstępna to plan na ok. 15 minut ćwiczeń dziennie do naszego spotkania.
        </p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-6">
          {preLessons.map((lesson) => (
            <Link key={lesson.slug} href={preLessonPath(lesson)} className={`${card} no-underline`}>
              <span className="font-mono text-[13px] font-medium uppercase">{lesson.levelName}</span>
              <span className="text-xl font-semibold text-ink">{lesson.title}</span>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}

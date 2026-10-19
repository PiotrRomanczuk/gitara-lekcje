import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PreLessonPage } from "@/components/pre-lesson/PreLessonPage";
import { findPreLesson, preLessonPath, preLessons } from "@/lib/pre-lessons";

/** Tylko trzy poziomy z rejestru — inne adresy dają 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return preLessons.map((lesson) => ({ poziom: lesson.slug }));
}

export async function generateMetadata({ params }: PageProps<"/przed-lekcja/[poziom]">): Promise<Metadata> {
  const lesson = findPreLesson((await params).poziom);
  if (!lesson) return {};
  // Materiał dla zapisanych uczniów (link z maila po rezerwacji) — poza wynikami Google.
  return {
    title: `Przed pierwszą lekcją: ${lesson.title}`,
    description: lesson.intro,
    alternates: { canonical: preLessonPath(lesson) },
    robots: { index: false, follow: false },
  };
}

export default async function PreLessonRoute({ params }: PageProps<"/przed-lekcja/[poziom]">) {
  const lesson = findPreLesson((await params).poziom);
  if (!lesson) notFound();
  return <PreLessonPage lesson={lesson} />;
}

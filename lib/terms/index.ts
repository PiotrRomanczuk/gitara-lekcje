import { lessonSections } from "./lessons";
import { rightsSections } from "./rights";

/**
 * Regulamin zajęć — treść zgodna z cennikiem, FAQ i gwarancją (lib/content.ts).
 * Liczby i terminy biorą się z lib/site.ts, więc zmiana ceny lub czasu odwołania aktualizuje też regulamin.
 */
export type TermsSection = { title: string; points: string[] };

export const termsUpdated = "2026-10-05";

export const termsSections: TermsSection[] = [...lessonSections, ...rightsSections];

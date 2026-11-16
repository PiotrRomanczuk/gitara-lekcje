import type { FaqItem } from "../content";

export type RouteStep = { title: string; text: string };

export type LocationGroup = "prawy-brzeg" | "okolice" | "metro";

/**
 * Strona dojazdowa: jedna dzielnica, miejscowość albo linia metra. Każda ma własną trasę i FAQ —
 * bez tego Google traktuje zestaw stron lokalnych jako „doorway pages”.
 */
export type LocationMeta = {
  slug: string;
  group: LocationGroup;
  /** Krótka nazwa na listach i w okruszkach. */
  name: string;
  /** Dzielnice/miejscowości do `areaServed` w LocalBusiness (puste dla linii metra). */
  served: string[];
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** Dłuższy opis pod leadem (akapity) — dla stron, które muszą mieć własną treść poza trasą i FAQ. */
  about?: string[];
  /** Osiedla lub miejscowości, które strona obejmuje. */
  areas: string[];
  route: RouteStep[];
  faq: FaqItem[];
  /** Linia metra, której pełną tabelę czasów pokazuje strona. */
  line?: "M1" | "M2";
  updated: string;
};

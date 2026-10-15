import type { ComponentType } from "react";
import type { ArticleKey } from "@/lib/articles";
import { AdultsArticleBody, adultsToc } from "./AdultsArticleBody";
import type { TocEntry } from "./ArticleParts";
import { ChordFArticleBody, chordFToc } from "./ChordFArticleBody";
import { ComebackArticleBody, comebackToc } from "./ComebackArticleBody";
import { DurationArticleBody, durationToc } from "./DurationArticleBody";
import { ElectricArticleBody, electricToc } from "./ElectricArticleBody";
import { FingerPainArticleBody, fingerPainToc } from "./FingerPainArticleBody";
import { FirstChordsArticleBody, firstChordsToc } from "./FirstChordsArticleBody";
import { FirstGuitarArticleBody, firstGuitarToc } from "./FirstGuitarArticleBody";
import { GuitarOrPianoArticleBody, guitarOrPianoToc } from "./GuitarOrPianoArticleBody";
import { HobbyArticleBody, hobbyToc } from "./HobbyArticleBody";
import { PracticeArticleBody, practiceToc } from "./PracticeArticleBody";
import { PriceArticleBody, pricesToc } from "./PriceArticleBody";
import { SelfStudyArticleBody, selfStudyToc } from "./SelfStudyArticleBody";
import { SingingArticleBody, singingToc } from "./SingingArticleBody";
import { SongsArticleBody, songsToc } from "./SongsArticleBody";

type ArticleContent = { toc: TocEntry[]; Body: ComponentType<{ toc: TocEntry[] }> };

/** Treść każdego artykułu z rejestru (metadane są w lib/articles.ts, żeby sitemap nie importował komponentów). */
export const articleContent: Record<ArticleKey, ArticleContent> = {
  prices: { toc: pricesToc, Body: PriceArticleBody },
  duration: { toc: durationToc, Body: DurationArticleBody },
  adults: { toc: adultsToc, Body: AdultsArticleBody },
  firstGuitar: { toc: firstGuitarToc, Body: FirstGuitarArticleBody },
  electric: { toc: electricToc, Body: ElectricArticleBody },
  songs: { toc: songsToc, Body: SongsArticleBody },
  chordF: { toc: chordFToc, Body: ChordFArticleBody },
  practice: { toc: practiceToc, Body: PracticeArticleBody },
  selfStudy: { toc: selfStudyToc, Body: SelfStudyArticleBody },
  singing: { toc: singingToc, Body: SingingArticleBody },
  guitarOrPiano: { toc: guitarOrPianoToc, Body: GuitarOrPianoArticleBody },
  hobby: { toc: hobbyToc, Body: HobbyArticleBody },
  comeback: { toc: comebackToc, Body: ComebackArticleBody },
  firstChords: { toc: firstChordsToc, Body: FirstChordsArticleBody },
  fingerPain: { toc: fingerPainToc, Body: FingerPainArticleBody },
};

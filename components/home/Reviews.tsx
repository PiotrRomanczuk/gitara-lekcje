import { reviews, studentClips } from "@/lib/content";
import { site } from "@/lib/site";
import { h2 } from "@/lib/ui";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PlayIcon, VideoFacade } from "@/components/ui/VideoFacade";

/** Nagrania uczniów pokazujemy dopiero, gdy choć jedno ma link do wideo. */
const hasClips = studentClips.some((clip) => clip.videoUrl);
/** Strona główna mówi do dorosłych — opinie o uczeniu młodzieży zostają poza nią. */
const adultReviews = reviews.filter((review) => !review.isYouth);

export function Reviews() {
  return (
    <section id="opinie" className="container-page section-gap flex flex-col gap-[clamp(24px,3vw,40px)]">
      <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-4">
          <SectionLabel num="06">Opinie</SectionLabel>
          <h2 className={h2}>
            {site.googleRating.rating ? `★ ${site.googleRating.rating} w Google` : "Co mówią uczniowie"}
          </h2>
        </div>
        {site.links.googleReviews && (
          <a href={site.links.googleReviews} className="flex min-h-11 items-center font-semibold underline underline-offset-4">
            Zobacz wszystkie opinie w Google ({site.googleRating.reviewCount}) →
          </a>
        )}
      </div>
      <div data-reveal-stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6">
        {adultReviews.map((review) => (
          <figure key={review.name} className="motion-lift m-0 flex flex-col gap-3.5 border-2 border-ink bg-paper-raised p-6">
            <span aria-label="5 na 5 gwiazdek" className="text-xl tracking-[2px] text-accent">★★★★★</span>
            <blockquote className="m-0 text-[17px] leading-relaxed">„{review.text}”</blockquote>
            <figcaption className="mt-auto flex flex-col gap-0.5">
              <strong>{review.name}</strong>
              {review.role && (
                <span className="font-mono text-xs font-medium text-ink-muted uppercase">{review.role}</span>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
      {hasClips && (
        <div className="flex flex-col gap-4">
          <h3 className="m-0 font-display text-[32px] font-black uppercase">Posłuchaj uczniów</h3>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,220px),1fr))] gap-4">
            {studentClips.map((clip, i) => (
              <VideoFacade
                key={i}
                videoUrl={clip.videoUrl}
                title={clip.label.replace("\n", " · ")}
                className="placeholder-dark flex aspect-[9/14] w-full flex-col items-start justify-between p-4 text-left text-paper"
              >
                <PlayIcon size="sm" />
                <span className="font-mono text-xs leading-normal font-medium whitespace-pre-line">{clip.label}</span>
              </VideoFacade>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

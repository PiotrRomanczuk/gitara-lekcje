import { LocationLinks } from "@/components/location/LocationLinks";
import { site } from "@/lib/site";
import { label } from "@/lib/ui";

/** Linki z każdego artykułu do stron dojazdowych — bez nich dzielnice dostają linki tylko ze strony głównej. */
export function ArticleLocations() {
  return (
    <nav aria-label="Dojazd na lekcje" className="mt-12 flex flex-col gap-4">
      <span className={`${label} text-xs text-ink-muted`}>Lekcje stacjonarnie — dojazd z Twojej okolicy</span>
      <p className="m-0 text-base leading-[1.6] text-ink-muted">
        Uczę przy {site.address.transit.replace("Metro M2, stacja", "stacji metra")} ({site.district}). Sprawdź trasę i
        czas dojazdu ze swojej dzielnicy:
      </p>
      <LocationLinks />
    </nav>
  );
}

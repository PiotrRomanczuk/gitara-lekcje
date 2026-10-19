import Link from "next/link";
import { locationGroups, locationList, locationPath } from "@/lib/locations";
import { label } from "@/lib/ui";

/** Na stronie zbiorczej nie ma h2 nad listą, więc grupy są h2; pod stroną lokalną — h3 pod sekcją. */
type Props = { currentSlug?: string; headingLevel?: "h2" | "h3" };

/** Lista stron dojazdowych w grupach — na stronie zbiorczej i pod każdą stroną lokalną. */
export function LocationLinks({ currentSlug, headingLevel: Heading = "h3" }: Props) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-8">
      {locationGroups.map(({ group, title }) => (
        <div key={group} className="flex flex-col">
          <Heading className={`m-0 border-b-2 border-ink pb-3 ${label}`}>{title}</Heading>
          <ul className="m-0 flex list-none flex-col p-0">
            {locationList
              .filter((location) => location.group === group)
              .map((location) => (
                <li key={location.slug} className="border-b border-line">
                  {location.slug === currentSlug ? (
                    <span className="flex min-h-12 items-center text-ink-muted">{location.name}</span>
                  ) : (
                    <Link href={locationPath(location)} className="flex min-h-12 items-center">
                      {location.name} →
                    </Link>
                  )}
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

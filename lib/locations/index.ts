import { districtLocations } from "./districts";
import { lineLocations } from "./lines";
import { outskirtLocations } from "./outskirts";
import { pragaPolnocLocation } from "./praga-polnoc";
import type { LocationGroup, LocationMeta } from "./types";

export type { LocationGroup, LocationMeta, RouteStep } from "./types";

export const LOCATIONS_PATH = "/lekcje-gitary";

export const LOCATIONS: Record<string, LocationMeta> = {
  [pragaPolnocLocation.slug]: pragaPolnocLocation,
  ...districtLocations,
  ...outskirtLocations,
  ...lineLocations,
};

export const locationList: LocationMeta[] = Object.values(LOCATIONS);

export const locationGroups: { group: LocationGroup; title: string }[] = [
  { group: "prawy-brzeg", title: "Prawy brzeg Wisły" },
  { group: "okolice", title: "Okolice Warszawy" },
  { group: "metro", title: "Linie metra" },
];

export const locationPath = (location: Pick<LocationMeta, "slug">) => `${LOCATIONS_PATH}/${location.slug}`;

export function findLocation(slug: string): LocationMeta | undefined {
  return Object.hasOwn(LOCATIONS, slug) ? LOCATIONS[slug] : undefined;
}

/** Wszystkie obsługiwane dzielnice i miejscowości (do `areaServed`). */
export const servedAreas: string[] = locationList.flatMap((location) => location.served);

export const latestLocationUpdate = () => locationList.map((location) => location.updated).sort().at(-1) ?? "";

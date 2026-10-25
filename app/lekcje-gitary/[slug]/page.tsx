import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocationPage } from "@/components/location/LocationPage";
import { findLocation, locationList, locationPath } from "@/lib/locations";
import { OG_IMAGE } from "@/lib/site";

/** Tylko lokalizacje z rejestru — inne adresy pod /lekcje-gitary/ dają 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return locationList.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: PageProps<"/lekcje-gitary/[slug]">): Promise<Metadata> {
  const location = findLocation((await params).slug);
  if (!location) return {};
  // Tytuły lokalne są pełne i bez dopisku z szablonu, żeby zmieścić się w ~60 znakach wyniku Google.
  return {
    title: { absolute: location.title },
    description: location.description,
    alternates: { canonical: locationPath(location) },
    openGraph: { title: location.title, description: location.description, url: locationPath(location), images: [OG_IMAGE] },
  };
}

export default async function LocationRoute({ params }: PageProps<"/lekcje-gitary/[slug]">) {
  const location = findLocation((await params).slug);
  if (!location) notFound();
  return <LocationPage location={location} />;
}

import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  /** Szerokość renderowania (atrybut sizes), żeby przeglądarka nie pobierała za dużej wersji. */
  sizes: string;
  /** Który fragment zdjęcia zostaje przy przycinaniu do ramki, np. "35% 50%". */
  position?: string;
  isPriority?: boolean;
  className?: string;
};

/** Zdjęcie wypełniające ramkę z projektu (object-cover); ramka musi mieć wymiary. */
export function Photo({ src, alt, sizes, position = "50% 50%", isPriority = false, className = "" }: Props) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        fetchPriority={isPriority ? "high" : undefined}
        loading={isPriority ? "eager" : "lazy"}
        className="object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}

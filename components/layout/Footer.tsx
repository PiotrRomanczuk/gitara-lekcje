import Link from "next/link";
import { articleList, articlePath } from "@/lib/articles";
import { LOCATIONS_PATH } from "@/lib/locations";
import { EN_PATH } from "@/lib/en";
import { BOOKING_HREF, site, YOUTH_PATH } from "@/lib/site";
import { label } from "@/lib/ui";
import { CookieSettingsButton } from "./CookieSettingsButton";

const linkRow = "flex min-h-9 items-center";
const colTitle = `${label} mb-1 text-xs text-ink-soft`;

/** Linki zewnętrzne pokazujemy tylko, gdy są uzupełnione w lib/site.ts. */
const externalLinks = [
  { href: site.links.googleProfile, label: "Wizytówka Google" },
  { href: site.links.instagram, label: "Instagram" },
  { href: site.links.youtube, label: "YouTube" },
  { href: "https://angielski.romanczuk.online", label: "Angielski online" },
  { href: site.links.homepage, label: "romanczuk.online" },
].filter((link) => link.href);

export function Footer() {
  return (
    <footer className="bg-ink-deep pb-[84px] text-paper desk:pb-0">
      <div className="container-page grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-8 py-12">
        <div className="flex flex-col gap-2">
          <span className="font-display text-[28px] font-black uppercase">{site.teacherName}</span>
          <span className="text-sm text-ink-soft">
            Nauka gry na gitarze · {site.address.street}, {site.district}, {site.city}
          </span>
        </div>
        <div className="flex flex-col gap-1 text-[15px]">
          <span className={colTitle}>Kontakt</span>
          {site.phoneHref ? (
            <a href={site.phoneHref} className="flex min-h-11 items-center font-display text-[26px] font-black">
              {site.phoneDisplay}
            </a>
          ) : (
            <Link href={BOOKING_HREF} className="flex min-h-11 items-center font-display text-[26px] font-black uppercase">
              Rezerwacja online
            </Link>
          )}
          <span className="text-sm text-ink-soft">{site.address.transit}</span>
        </div>
        <div className="flex flex-col gap-1 text-[15px]">
          <span className={colTitle}>Online</span>
          {externalLinks.map((link) => (
            <a key={link.label} href={link.href} className={linkRow}>
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-1 text-[15px]">
          <Link href="/poradnik" className={`${colTitle} no-underline`}>Poradnik</Link>
          {articleList.slice(0, 4).map((article) => (
            <Link key={article.slug} href={articlePath(article)} className="flex min-h-9 items-center py-1 leading-snug">
              {article.title}
            </Link>
          ))}
          <Link href="/poradnik" className={linkRow}>Wszystkie artykuły ({articleList.length}) →</Link>
        </div>
        <div className="flex flex-col gap-1 text-[15px]">
          <span className={colTitle}>Informacje</span>
          <Link href={YOUTH_PATH} className={linkRow}>Lekcje dla młodzieży</Link>
          <Link href={LOCATIONS_PATH} className={linkRow}>Dojazd: dzielnice, okolice, metro</Link>
          <Link href={EN_PATH} hrefLang="en" lang="en" className={linkRow}>Guitar lessons in English</Link>
          <Link href="/regulamin" className={linkRow}>Regulamin zajęć</Link>
          <Link href="/polityka-prywatnosci" className={linkRow}>Polityka prywatności</Link>
          <CookieSettingsButton />
        </div>
      </div>
    </footer>
  );
}

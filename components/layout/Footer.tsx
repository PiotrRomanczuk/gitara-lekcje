import Link from "next/link";
import { site } from "@/lib/site";
import { label } from "@/lib/ui";
import { CookieSettingsButton } from "./CookieSettingsButton";

const linkRow = "flex min-h-9 items-center";
const colTitle = `${label} mb-1 text-xs text-ink-soft`;

export function Footer() {
  return (
    <footer className="bg-ink-deep pb-[84px] text-paper desk:pb-0">
      <div className="container-page grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-8 py-12">
        <div className="flex flex-col gap-2">
          <span className="font-display text-[28px] font-black uppercase">{site.teacherName}</span>
          <span className="text-sm text-ink-soft">
            Lekcje gry na gitarze · {site.district}, {site.city}
          </span>
        </div>
        <div className="flex flex-col gap-1 text-[15px]">
          <span className={colTitle}>Kontakt</span>
          <a href={site.phoneHref} className="flex min-h-11 items-center font-display text-[26px] font-black">
            {site.phoneDisplay}
          </a>
          <a href={site.links.googleProfile} className={linkRow}>Wizytówka Google</a>
        </div>
        <div className="flex flex-col gap-1 text-[15px]">
          <span className={colTitle}>Social</span>
          <a href={site.links.instagram} className={linkRow}>Instagram</a>
          <a href={site.links.youtube} className={linkRow}>YouTube</a>
          <a href={site.links.homepage} className={linkRow}>romanczuk.online</a>
        </div>
        <div className="flex flex-col gap-1 text-[15px]">
          <span className={colTitle}>Informacje</span>
          <Link href="/lekcje-gitary-dla-dzieci" className={linkRow}>Lekcje dla dzieci</Link>
          <Link href="/poradnik/ile-kosztuja-lekcje-gitary" className={linkRow}>Ile kosztują lekcje gitary?</Link>
          <Link href="/polityka-prywatnosci" className={linkRow}>Polityka prywatności</Link>
          <CookieSettingsButton />
        </div>
      </div>
    </footer>
  );
}

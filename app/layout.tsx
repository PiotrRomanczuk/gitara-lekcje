import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import localFont from "next/font/local";
import { BookingPopup } from "@/components/booking/BookingPopup";
import { Analytics } from "@/components/consent/Analytics";
import { AttributionCapture } from "@/components/consent/AttributionCapture";
import { Clarity } from "@/components/consent/Clarity";
import { CloudflareBeacon } from "@/components/consent/CloudflareBeacon";
import { CookieBanner } from "@/components/consent/CookieBanner";
import { Footer } from "@/components/layout/Footer";
import { MobileCta } from "@/components/layout/MobileCta";
import { Reveal } from "@/components/layout/Reveal";
import { site } from "@/lib/site";
import "./globals.css";

// `subsets` w next/font decyduje tylko o preloadzie — latin-ext (polskie znaki) i tak jest w CSS przez unicode-range
// i dociąga się, gdy na stronie pojawi się „ą”. Preload tylko latin: mniej bajtów przed pierwszym renderem
// (Lighthouse na telefonie liczy je do LCP). Mono zostaje z preloadem — bez niego etykiety w hero podmieniały font
// po pierwszym renderze i rósł Speed Index.
// Bez kursywy Plex Sans (Turbopack ma z nią problem przy next/font).
/*
 * Big Shoulders lokalnie: next/font/google nie zna jego metryk, więc nie budował dopasowanego fontu zastępczego,
 * a podmiana fontu przesuwała H1 (CLS ok. 0,07 na wolnym łączu).
 * Automatyczny fallback Next liczy szerokość z małych liter, a nagłówki są wersalikami — stąd własny w globals.css. Plik to statyczna instancja Black (wght 900,
 * opsz 72 — jedyna używana), podzbiór latin + latin-ext. Licencja OFL: app/fonts/BigShoulders-OFL.txt.
 */
const bigShoulders = localFont({
  src: "./fonts/BigShoulders-Black.woff2",
  weight: "900",
  display: "swap",
  // Własny font zastępczy dopasowany do wersalików jest w globals.css („Big Shoulders Fallback”).
  adjustFontFallback: false,
  variable: "--font-big-shoulders",
});
const sans = IBM_Plex_Sans({ subsets: ["latin"], variable: "--font-plex-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono" });

// Meta tagi weryfikacyjne — zapasowo, gdy Search Console / Bing nie da się zweryfikować rekordem DNS.
const googleVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_VERIFICATION;

/** Frazy z GSC (2026-10-12): „nauka gry na gitarze praga północ”, „lekcje gitary praga północ” — obie w tytule. */
const homeTitle = `Nauka gry na gitarze ${site.district} — lekcje gitary dla dorosłych`;
const homeDescription = `Lekcje gitary dla dorosłych, ${site.city} ${site.district}, metro Szwedzka. Nauka od zera 1:1, ${site.prices.single} zł / ${site.prices.lessonMinutes} min, pierwsze piosenki w 3 miesiące.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: homeTitle, template: `%s | ${site.teacherName}` },
  description: homeDescription,
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: `Lekcje gitary — ${site.teacherName}`,
    // Obraz: app/opengraph-image.tsx (/ i podstrony bez własnego) oraz app/en/opengraph-image.tsx (/en).
  },
  // Bez title/description/images: X bierze wtedy og:* danej podstrony (wcześniej każda podstrona miała tu tytuł strony głównej).
  twitter: { card: "summary_large_image" },
  alternates: {
    canonical: "./",
  },
  // Do czasu uzupełnienia danych strona nie trafia do Google.
  robots: site.isLaunched ? { index: true, follow: true } : { index: false, follow: false },
  verification: {
    ...(googleVerification ? { google: googleVerification } : {}),
    ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
  },
};

export const viewport: Viewport = { themeColor: "#17322A" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={`${bigShoulders.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen">
        {children}
        <Footer />
        <MobileCta />
        <BookingPopup />
        <CookieBanner />
        <Analytics />
        <Clarity />
        <AttributionCapture />
        <CloudflareBeacon />
        <Reveal />
      </body>
    </html>
  );
}

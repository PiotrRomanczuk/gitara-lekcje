import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@/components/consent/Analytics";
import { CloudflareBeacon } from "@/components/consent/CloudflareBeacon";
import { CookieBanner } from "@/components/consent/CookieBanner";
import { Footer } from "@/components/layout/Footer";
import { MobileCta } from "@/components/layout/MobileCta";
import { Reveal } from "@/components/layout/Reveal";
import { site } from "@/lib/site";
import "./globals.css";

// latin-ext = polskie znaki. Bez kursywy Plex Sans (Turbopack ma z nią problem przy next/font).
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
const sans = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-plex-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], variable: "--font-plex-mono" });

// Meta tagi weryfikacyjne — zapasowo, gdy Search Console / Bing nie da się zweryfikować rekordem DNS.
const googleVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Nauka gry na gitarze ${site.city}, ${site.district} | ${site.teacherName}`,
    template: `%s | ${site.teacherName}`,
  },
  description: `Nauka gry na gitarze w ${site.cityLocative} (${site.district}, ${site.address.street}): indywidualne lekcje z nauczycielem gitary dla początkujących, młodzieży i dorosłych. ${site.prices.single} zł / ${site.prices.lessonMinutes} min.`,
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: `Lekcje gitary — ${site.teacherName}`,
    images: [{ url: "/images/gitara-hero.jpg", width: 960, height: 640 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Nauka gry na gitarze ${site.city}, ${site.district} | ${site.teacherName}`,
    description: `Indywidualne lekcje gry na gitarze. ${site.prices.single} zł / ${site.prices.lessonMinutes} min.`,
    images: ["/images/gitara-hero.jpg"],
  },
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
        <CookieBanner />
        <Analytics />
        <CloudflareBeacon />
        <Reveal />
      </body>
    </html>
  );
}

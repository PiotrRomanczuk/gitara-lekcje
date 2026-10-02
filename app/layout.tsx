import type { Metadata, Viewport } from "next";
import { Big_Shoulders, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { Analytics } from "@/components/consent/Analytics";
import { CookieBanner } from "@/components/consent/CookieBanner";
import { Footer } from "@/components/layout/Footer";
import { MobileCta } from "@/components/layout/MobileCta";
import { Reveal } from "@/components/layout/Reveal";
import { site } from "@/lib/site";
import "./globals.css";

// latin-ext = polskie znaki. Bez kursywy Plex Sans (Turbopack ma z nią problem przy next/font).
const display = Big_Shoulders({ subsets: ["latin", "latin-ext"], axes: ["opsz"], variable: "--font-big-shoulders" });
const sans = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-plex-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], variable: "--font-plex-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Lekcje gry na gitarze — ${site.district}, ${site.city}`,
    template: `%s | ${site.teacherName}`,
  },
  description: `Indywidualne lekcje gitary dla młodzieży i dorosłych ${site.districtLocative} (${site.address.street}, metro Szwedzka). ${site.prices.single} zł za ${site.prices.lessonMinutes} minut, notatki po każdej lekcji.`,
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: `Lekcje gitary — ${site.teacherName}`,
    images: [{ url: "/images/gitara-hero.jpg", width: 960, height: 640 }],
  },
  // Do czasu uzupełnienia danych strona nie trafia do Google.
  robots: site.isLaunched ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#17322A" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen">
        {children}
        <Footer />
        <MobileCta />
        <CookieBanner />
        <Analytics />
        <Reveal />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  alternates: { canonical: "/polityka-prywatnosci" },
};

const h2 = "mt-10 mb-3 font-display text-3xl font-black uppercase";

/** Szkielet do uzupełnienia — przed startem sprawdź treść pod kątem RODO. */
export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Strona główna", path: "/" }, { name: "Polityka prywatności", path: "/polityka-prywatnosci" }])} />
      <Header variant="article" />
      <main className="container-page max-w-[760px] pt-[clamp(24px,4vw,56px)] pb-[clamp(56px,8vw,112px)] text-[17px] leading-[1.7]">
        <h1 className="m-0 font-display text-[clamp(44px,5.6vw,80px)] leading-[0.92] font-black uppercase">
          Polityka prywatności
        </h1>
        <h2 className={h2}>Administrator danych</h2>
        <p>
          Administratorem danych jest {site.teacherName}, {site.address.street}, {site.city}, kontakt:{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <h2 className={h2}>Jakie dane i po co</h2>
        <ul className="flex list-disc flex-col gap-2 pl-[22px]">
          <li>
            <strong>Rezerwacja lekcji</strong> (kalendarz Cal.com): imię, e-mail, odpowiedzi z formularza — w
            celu umówienia i przeprowadzenia lekcji (art. 6 ust. 1 lit. b RODO).
          </li>
          <li>
            <strong>Nagranie audio lekcji</strong>: Twój głos i gra podczas lekcji — wyłącznie po to, żeby przygotować
            osobistą notatkę z lekcji w aplikacji Strummy. Nagrania nie udostępniam nikomu (Ty też dostajesz tylko notatkę) i usuwam je
            zaraz po jej napisaniu. Podstawą jest Twoja zgoda (art. 6 ust. 1 lit. a RODO) — możesz
            odmówić lub ją wycofać w każdej chwili, a lekcja odbędzie się bez nagrywania.
          </li>
          <li>
            <strong>Lista oczekujących</strong>: imię, telefon lub e-mail, preferowane terminy — na podstawie Twojej
            zgody (art. 6 ust. 1 lit. a RODO), do czasu jej wycofania.
          </li>
          <li>
            <strong>Statystyki</strong> (Google Analytics 4), <strong>nagrania sesji i mapy kliknięć</strong>{" "}
            (Microsoft Clarity: przewijanie, kliknięcia i ruch myszy, bez treści wpisywanej w pola formularzy),{" "}
            <strong>pomiar skuteczności reklam</strong> (Google Ads: czy wejście z reklamy zakończyło się rezerwacją lub
            zapisem, bez personalizacji reklam) i <strong>mapa Google</strong> — tylko po kliknięciu „Akceptuję” w
            banerze cookies.
          </li>
          <li>
            <strong>Źródło wizyty</strong>: skąd trafiłeś na stronę (np. wyszukiwarka, reklama, wizytówka Google —
            parametry UTM i identyfikator kliknięcia reklamy) i pierwsza odwiedzona podstrona. Zapisywane w pamięci
            przeglądarki tylko na czas wizyty i dołączane do rezerwacji lub zapisu na listę oczekujących, które sam
            wysyłasz — żebym wiedział, które kanały i dzielnice działają (art. 6 ust. 1 lit. f RODO).
          </li>
          <li>
            <strong>Statystyki bez cookies</strong> (Cloudflare Web Analytics): liczba odwiedzin, odwiedzane podstrony,
            źródło wejścia, typ urządzenia i szybkość ładowania strony. Bez cookies i bez identyfikatorów pozwalających
            rozpoznać Ciebie lub Twoje urządzenie, dane są widoczne tylko zbiorczo (art. 6 ust. 1 lit. f RODO —
            uzasadniony interes w ocenie działania strony).
          </li>
        </ul>
        <h2 className={h2}>Pliki cookies</h2>
        <p>
          Bez Twojej zgody strona nie zapisuje cookies analitycznych ani reklamowych i nie ładuje mapy Google. Wybór zapisuje się w
          pamięci przeglądarki (localStorage). Zmienisz go w każdej chwili przez „Ustawienia cookies” w stopce.
        </p>
        <h2 className={h2}>Odbiorcy danych</h2>
        <p>
          Cal.com (kalendarz rezerwacji), Google (Analytics, Ads, Mapy), Microsoft (Clarity), Cloudflare (statystyki
          bez cookies), Vercel
          (hosting strony).
        </p>
        <h2 className={h2}>Twoje prawa</h2>
        <p>
          Masz prawo do dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przeniesienia,
          wycofania zgody oraz skargi do Prezesa UODO.
        </p>
      </main>
    </>
  );
}

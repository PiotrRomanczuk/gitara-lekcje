import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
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
      <Header variant="article" />
      <main className="container-page max-w-[760px] pt-[clamp(24px,4vw,56px)] pb-[clamp(56px,8vw,112px)] text-[17px] leading-[1.7]">
        <h1 className="m-0 font-display text-[clamp(44px,5.6vw,80px)] leading-[0.92] font-black uppercase">
          Polityka prywatności
        </h1>
        <h2 className={h2}>Administrator danych</h2>
        <p>
          Administratorem danych jest {site.teacherName}, [adres], kontakt: {site.phoneDisplay}, [e-mail].
        </p>
        <h2 className={h2}>Jakie dane i po co</h2>
        <ul className="flex list-disc flex-col gap-2 pl-[22px]">
          <li>
            <strong>Rezerwacja lekcji próbnej</strong> (kalendarz Cal.com): imię, e-mail, odpowiedzi z formularza — w
            celu umówienia i przeprowadzenia lekcji (art. 6 ust. 1 lit. b RODO).
          </li>
          <li>
            <strong>Lista oczekujących</strong>: imię, telefon lub e-mail, preferowane terminy — na podstawie Twojej
            zgody (art. 6 ust. 1 lit. a RODO), do czasu jej wycofania.
          </li>
          <li>
            <strong>Statystyki</strong> (Google Analytics 4) i <strong>mapa Google</strong> — tylko po kliknięciu
            „Akceptuję” w banerze cookies.
          </li>
        </ul>
        <h2 className={h2}>Pliki cookies</h2>
        <p>
          Bez Twojej zgody strona nie zapisuje cookies analitycznych ani nie ładuje mapy Google. Wybór zapisuje się w
          pamięci przeglądarki (localStorage). Zmienisz go w każdej chwili przez „Ustawienia cookies” w stopce.
        </p>
        <h2 className={h2}>Odbiorcy danych</h2>
        <p>[Cal.com, Google (Analytics, Maps), Vercel (hosting) — uzupełnij o faktycznie używane usługi.]</p>
        <h2 className={h2}>Twoje prawa</h2>
        <p>
          Masz prawo do dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przeniesienia,
          wycofania zgody oraz skargi do Prezesa UODO.
        </p>
      </main>
    </>
  );
}

// Storyboard, cue sheet i opis rozwiązań filmu promo (z Claude Design → Promo YouTube.dc.html).

/** [nr, czas, kadr, tło, kolor tekstu, scena, opis, czas seek] */
export const BOARD: [string, string, string, string, string, string, string, number][] = [
  ["01", "2,2 s", "Twoja gitara kurzy się w kącie?", "#0e231d", "#efe9dc", "Hak", "Sześć strun rysuje się przez ekran i drga przy każdej ósemce arpeggio. Słowa wbijają się stemplem; KURZY SIĘ W KĄCIE? na czerwonych blokach z twardym cieniem. Na 2,5 s pełne uderzenie: drgają wszystkie struny i cały napis. Kamera powoli najeżdża (+5%).", 2.2],
  ["02", "7,6 s", "Nauka gry na gitarze — Praga-Północ", "#efe9dc", "#17322a", "Kim jestem", "Papierowa kurtyna z czerwoną krawędzią podjeżdża od dołu. Linie nagłówka wysuwają się spod maski co ósemkę. Zdjęcie odsłania się od dołu i powoli oddala. Bursztynowa kropka-palec przeskakuje po progach I→IV; na raz taktu (7,5 s) pojawia się podpis „Uczy Piotr Romańczuk”.", 7.6],
  ["03", "12,8 s", "Od pierwszej lekcji do piosenki", "#efe9dc", "#17322a", "Lekcje", "Czerwona kreska „tu gramy” przejeżdża z prawej do lewej i odsłania scenę. Cztery kroki stoją między progami gryfu i wchodzą na kolejne ćwierćnuty; bursztynowy pasek-palec przesuwa się sprężyście nad aktywnym krokiem. Na dole tabulatura: cyfry zapalają się na czerwono przy kresce.", 12.8],
  ["04", "18,0 s", "Nic nie ginie w zeszycie", "#17322a", "#efe9dc", "Strummy", "Kolumna kroku 3 zalewa się zielenią i rozszerza na cały ekran. Telefon wjeżdża od dołu na sprężynie, z czerwonym cieniem. Kamera najeżdża na listę; na raz (17,5 s) Wonderwall obraca się z ĆWICZĘ na GRAM, licznik przewija się 2→3, pasek postępu rośnie.", 18.0],
  ["05", "22,2 s", "120 zł · 3 mies. · M2", "#efe9dc", "#17322a", "Konkrety", "Kartka papieru wjeżdża z prawej z czerwonym cieniem krawędzi. Karty leżą płasko, potem na kolejne ćwierćnuty odklejają się: cień rośnie od 0 do 14 px, liczby odliczają. Na 22,5 s karty drgają jak struna.", 22.2],
  ["06", "28,5 s", "Umów pierwszą lekcję", "#c42f17", "#ffffff", "CTA", "Sześć czerwonych pasów wjeżdża naprzemiennie z lewej i prawej, a ich osie zostają jako ciemne struny. Stemple UMÓW PIERWSZĄ / LEKCJĘ, podpis, przycisk gitarawarszawa.pl. Na 27,5 s przycisk wciska się w tło, struny drgają ostatni raz; od 28 s kadr stoi pod ekran końcowy.", 28.5],
];

/** [czas, takt.miara, scena, na ekranie, akcent muzyczny] */
export const CUE_ROWS: [string, string, string, string, string][] = [
  ["0,000", "1.1", "Hak", "Struny rysują się (start od 30% długości — ruch od pierwszej klatki)", "Wejście: pojedyncza nuta / flażolet"],
  ["0,313", "1.1+", "Hak", "Arpeggio: kolejne struny drgają co ósemkę (wzór E–D–G–B–e–B–G–D)", "Arpeggio ósemkami przez cały takt"],
  ["0,625", "1.2", "Hak", "Stempel TWOJA", "Akcent ósemki"],
  ["0,938", "1.2+", "Hak", "Stempel GITARA", "Akcent ósemki"],
  ["1,250", "1.3", "Hak", "Stempel KURZY (czerwony blok)", "Akcent ósemki"],
  ["1,563", "1.3+", "Hak", "Stempel SIĘ", "Akcent ósemki"],
  ["1,875", "1.4", "Hak", "Stempel W KĄCIE?", "Akcent ósemki"],
  ["2,500", "2.1", "Hak", "Wszystkie struny i napis drgają", "Uderzenie w dół, pełny akord"],
  ["3,750", "2.3", "Hak", "Drugie, słabsze drgnięcie strun", "Stłumione uderzenie (palm mute)"],
  ["4,400", "2.4+", "Hak → Kim jestem", "Papierowa kurtyna z czerwoną krawędzią rusza od dołu", "Przejście: slide po strunie w górę"],
  ["5,000", "3.1", "Kim jestem", "Kurtyna zamknięta; stempel etykiety 01", "Akord na raz"],
  ["5,313–6,250", "3.1+ – 3.3", "Kim jestem", "Cztery linie nagłówka co ósemkę; zdjęcie odsłania się od dołu (0,9 s)", "Rytmiczne bicie ósemkami"],
  ["6,563 / 6,875 / 7,188", "3.4 – 3.4+", "Kim jestem", "Progi I, II, III podświetlają się; kropka-palec przeskakuje", "Pojedyncze nuty w górę gryfu"],
  ["7,500", "4.1", "Kim jestem", "Próg IV zostaje zapalony; podpis „Uczy Piotr Romańczuk · metro M2 Szwedzka”", "Akcent na raz taktu"],
  ["9,450", "4.4", "Kim jestem → Lekcje", "Czerwona kreska „tu gramy” przejeżdża w lewo i odsłania scenę", "Przejście: szelest strun / glissando"],
  ["10,000", "5.1", "Lekcje", "Etykieta 02, tabulatura zaczyna płynąć", "Raz, początek riffu"],
  ["10,313", "5.1+", "Lekcje", "Nagłówek OD PIERWSZEJ LEKCJI DO PIOSENKI", "Ósemka"],
  ["10,625", "5.2", "Lekcje", "Krok 1 + pasek-palec", "Ćwierćnuta: uderzenie w dół"],
  ["11,250", "5.3", "Lekcje", "Krok 2, palec przeskakuje", "Ćwierćnuta"],
  ["11,875", "5.4", "Lekcje", "Krok 3", "Ćwierćnuta"],
  ["12,500", "6.1", "Lekcje", "Krok 4", "Raz taktu, mocniejsze uderzenie"],
  ["13,750", "6.3", "Lekcje", "Palec wraca na krok 3; kolumna zalewa się zielenią", "Pauza / zawieszony akord"],
  ["14,375", "6.4", "Lekcje → Strummy", "Kolumna kroku 3 rozszerza się na cały ekran", "Crescendo, przejście"],
  ["15,000", "7.1", "Strummy", "Telefon wjeżdża od dołu (sprężyna); etykieta 03", "Mocne uderzenie na raz"],
  ["15,625 / 15,938", "7.2 / 7.2+", "Strummy", "Stemple NIC NIE GINIE / W ZESZYCIE", "Akcenty ósemek"],
  ["16,563", "7.3+", "Strummy", "Podtytuł o notatkach i postępach", "Spokojne bicie"],
  ["17,000", "7.4", "Strummy", "Kamera najeżdża na listę piosenek (0,9 s)", "Narastanie"],
  ["17,500", "8.1", "Strummy", "Wonderwall: ĆWICZĘ → GRAM, licznik 2 → 3, pierścień", "Akord na raz + jasny dźwięk (flażolet)"],
  ["19,375", "8.4", "Strummy → Konkrety", "Kartka wjeżdża z prawej", "Przejście"],
  ["20,000", "9.1", "Konkrety", "Etykieta 04, karty leżą płasko", "Raz"],
  ["20,625 / 21,250 / 21,875", "9.2 / 9.3 / 9.4", "Konkrety", "Karty odklejają się kolejno; 120 i 3 odliczają, M2 stempel", "Ćwierćnuty, uderzenia w dół"],
  ["22,500", "10.1", "Konkrety", "Karty drgają jak struna", "Uderzenie w dół"],
  ["23,750", "10.3", "Konkrety", "Słabsze drgnięcie", "Stłumione uderzenie"],
  ["24,375–24,975", "10.4", "Konkrety → CTA", "Sześć czerwonych pasów wjeżdża naprzemiennie", "Szybkie arpeggio szesnastkami w górę"],
  ["25,000", "11.1", "CTA", "Ciemne struny rysują się na czerwonym tle", "Raz"],
  ["25,313 / 25,938", "11.1+ / 11.2+", "CTA", "Stemple UMÓW PIERWSZĄ / LEKCJĘ (pionowo: 3 stemple co ósemkę)", "Akcenty ósemek"],
  ["26,250", "11.3", "CTA", "Podpis: Piotr Romańczuk · Praga-Północ · M2 Szwedzka", "Ćwierćnuta"],
  ["26,563", "11.3+", "CTA", "Przycisk gitarawarszawa.pl wyskakuje", "Ósemka, przygotowanie"],
  ["27,500", "12.1", "CTA", "Przycisk wciska się w tło, fala, struny drgają ostatni raz", "Finałowy akord"],
  ["28,000–30,000", "12.2 – 12.4", "CTA", "Stabilny kadr pod ekran końcowy YouTube", "Wybrzmienie akordu"],
];

/** Pierwszy czas z komórki („5,313–6,250” → 5.313) + 0,02 s, żeby trafić już po akcencie. */
export const cueSeekTime = (t: string) => parseFloat(t.split(/[–/ ]/)[0].replace(",", ".")) + 0.02;

export const STRONG: [string, string, string][] = [
  ["01", "Struny jako nić przewodnia", "Ten sam motyw otwiera i zamyka film: drgające struny w haku wracają w CTA jako osie czerwonych pasów i drgają na finałowym akordzie. Widz bez dźwięku i tak „słyszy” rytm."],
  ["02", "Przejścia zbudowane z motywów strony", "Papierowa kurtyna, czerwona kreska „tu gramy”, kolumna kroku 3, która rozszerza się w ekran aplikacji, i kartka wjeżdżająca jak strona zinu. Każde cięcie mówi coś o marce, zamiast być zwykłym przenikaniem."],
  ["03", "Dowód zamiast obietnicy", "Wyróżnik nie jest opisany, tylko pokazany: kamera najeżdża na telefon i dokładnie na raz taktu „Wonderwall” zmienia się z ĆWICZĘ na GRAM, a licznik przewija się 2 → 3."],
  ["04", "Wszystko na siatce 96 BPM", "Stemple na ósemkach, kroki i karty na ćwierćnutach, sceny na raz co drugiego taktu. Muzykę podkłada się pod cue sheet bez przesuwania obrazu."],
];

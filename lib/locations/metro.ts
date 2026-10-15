/**
 * Stacje metra i orientacyjny czas dojazdu do Szwedzkiej. Reguła jak w lib/transit.ts: ok. 2 min na stację,
 * a z M1 doliczamy przesiadkę na Świętokrzyskiej. To szacunek, nie rozkład jazdy.
 */
export type Station = { name: string; area: string };
export type StationTime = Station & { minutes: number };

export const MINUTES_PER_STOP = 2;
export const TRANSFER_MINUTES = 5;
const HOME_STATION = "Szwedzka";
const TRANSFER_STATION = "Świętokrzyska";

/** Linia M2 z zachodu na wschód. */
export const m2Stations: Station[] = [
  { name: "Bemowo", area: "Bemowo" },
  { name: "Ulrychów", area: "Wola / Bemowo" },
  { name: "Księcia Janusza", area: "Wola" },
  { name: "Młynów", area: "Wola" },
  { name: "Płocka", area: "Wola" },
  { name: "Rondo Daszyńskiego", area: "Wola" },
  { name: "Rondo ONZ", area: "Śródmieście" },
  { name: "Świętokrzyska", area: "Śródmieście" },
  { name: "Nowy Świat-Uniwersytet", area: "Śródmieście" },
  { name: "Centrum Nauki Kopernik", area: "Powiśle" },
  { name: "Stadion Narodowy", area: "Praga-Południe" },
  { name: "Dworzec Wileński", area: "Praga-Północ" },
  { name: "Szwedzka", area: "Praga-Północ" },
  { name: "Targówek Mieszkaniowy", area: "Targówek" },
  { name: "Trocka", area: "Targówek" },
  { name: "Zacisze", area: "Targówek" },
  { name: "Kondratowicza", area: "Targówek" },
  { name: "Bródno", area: "Targówek" },
];

/** Linia M1 z północy na południe. */
export const m1Stations: Station[] = [
  { name: "Młociny", area: "Bielany" },
  { name: "Wawrzyszew", area: "Bielany" },
  { name: "Stare Bielany", area: "Bielany" },
  { name: "Słodowiec", area: "Bielany" },
  { name: "Marymont", area: "Żoliborz / Bielany" },
  { name: "Plac Wilsona", area: "Żoliborz" },
  { name: "Dworzec Gdański", area: "Muranów / Żoliborz" },
  { name: "Ratusz Arsenał", area: "Śródmieście" },
  { name: "Świętokrzyska", area: "Śródmieście" },
  { name: "Centrum", area: "Śródmieście" },
  { name: "Politechnika", area: "Śródmieście" },
  { name: "Pole Mokotowskie", area: "Mokotów" },
  { name: "Racławicka", area: "Mokotów" },
  { name: "Wierzbno", area: "Mokotów" },
  { name: "Wilanowska", area: "Mokotów" },
  { name: "Służew", area: "Mokotów / Ursynów" },
  { name: "Ursynów", area: "Ursynów" },
  { name: "Stokłosy", area: "Ursynów" },
  { name: "Imielin", area: "Ursynów" },
  { name: "Natolin", area: "Ursynów" },
  { name: "Kabaty", area: "Ursynów" },
];

function indexOn(stations: Station[], name: string): number {
  const index = stations.findIndex((station) => station.name === name);
  if (index < 0) throw new Error(`Nieznana stacja: ${name}`);
  return index;
}

/** Czas jazdy M2 do Szwedzkiej (bez przesiadki). */
export function m2Minutes(name: string): number {
  return Math.abs(indexOn(m2Stations, name) - indexOn(m2Stations, HOME_STATION)) * MINUTES_PER_STOP;
}

/** Czas z M1: dojazd do Świętokrzyskiej + przesiadka + M2 do Szwedzkiej. */
export function m1Minutes(name: string): number {
  const toTransfer = Math.abs(indexOn(m1Stations, name) - indexOn(m1Stations, TRANSFER_STATION)) * MINUTES_PER_STOP;
  return toTransfer + TRANSFER_MINUTES + m2Minutes(TRANSFER_STATION);
}

export function m2Times(): StationTime[] {
  return m2Stations
    .filter((station) => station.name !== HOME_STATION)
    .map((station) => ({ ...station, minutes: m2Minutes(station.name) }));
}

export function m1Times(): StationTime[] {
  return m1Stations.map((station) => ({ ...station, minutes: m1Minutes(station.name) }));
}

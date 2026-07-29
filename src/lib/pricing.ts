import { PropertyDetails } from "./inventory";

// Rough, transparent pricing model — not a quote. Numbers are ballpark figures based on typical
// Melbourne 2-mover / 3-mover hourly rates. Tune CREW_RATES / BASE_DURATION_HOURS as real job data
// comes in.

const CREW_BY_PROPERTY: Record<PropertyDetails["propertyType"], number> = {
  studio: 2,
  "1br": 2,
  "2br": 2,
  "3br": 3,
  "4br+": 4,
};

const TRUCK_BY_PROPERTY: Record<PropertyDetails["propertyType"], string> = {
  studio: "2 Tonne",
  "1br": "2 Tonne",
  "2br": "3 Tonne",
  "3br": "4 Tonne",
  "4br+": "6 Tonne",
};

// Base hands-on-site hours before travel time, by property size.
const BASE_DURATION_HOURS: Record<PropertyDetails["propertyType"], number> = {
  studio: 2,
  "1br": 3,
  "2br": 4,
  "3br": 5.5,
  "4br+": 7,
};

// $/hour by crew size (2 movers ~ market average for Melbourne, scales up per extra mover).
const HOURLY_RATE_BY_CREW: Record<number, number> = {
  2: 145,
  3: 185,
  4: 225,
};

export const OVERAGE_PER_15_MIN = 35;

export interface Estimate {
  crew: number;
  truck: string;
  durationHours: number; // rounded to nearest 0.5
  distanceKm: number;
  hourlyRate: number;
  priceFrom: number; // rounded down to nearest $10 — shown as "$priceFrom+"
  overagePer15Min: number;
}

export function estimateJob(details: PropertyDetails, distanceKm: number): Estimate {
  const crew = CREW_BY_PROPERTY[details.propertyType];
  const truck = TRUCK_BY_PROPERTY[details.propertyType];
  const hourlyRate = HOURLY_RATE_BY_CREW[crew];

  const drivingHours = distanceKm / 30; // rough average metro speed incl. loading zone traffic
  const rawDuration = BASE_DURATION_HOURS[details.propertyType] + drivingHours;
  const durationHours = Math.round(rawDuration * 2) / 2; // nearest 0.5h

  const rawPrice = hourlyRate * durationHours;
  const priceFrom = Math.floor(rawPrice / 10) * 10;

  return {
    crew,
    truck,
    durationHours,
    distanceKm,
    hourlyRate,
    priceFrom,
    overagePer15Min: OVERAGE_PER_15_MIN,
  };
}

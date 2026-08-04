// Melbourne suburb list used to power address autocomplete + "is this a real address" validation.
//
// This is a lightweight local dataset so the quote flow works out of the box with no API key.
// For production, swap `searchSuburbs` below for the Google Places Autocomplete API (or Geoscape/
// Mapbox) so it validates full street addresses, not just suburb names. The rest of the app
// (AddressAutocomplete component) doesn't need to change — just the data source.

export interface Suburb {
  suburb: string;
  postcode: string;
  distanceFromCbdKm: number; // rough straight-line distance, used for the demo price estimate
}

export const MELBOURNE_SUBURBS: Suburb[] = [
  { suburb: "Melbourne", postcode: "3000", distanceFromCbdKm: 0 },
  { suburb: "Southbank", postcode: "3006", distanceFromCbdKm: 1.5 },
  { suburb: "Docklands", postcode: "3008", distanceFromCbdKm: 2 },
  { suburb: "East Melbourne", postcode: "3002", distanceFromCbdKm: 2 },
  { suburb: "North Melbourne", postcode: "3051", distanceFromCbdKm: 2.5 },
  { suburb: "South Yarra", postcode: "3141", distanceFromCbdKm: 4.5 },
  { suburb: "Richmond", postcode: "3121", distanceFromCbdKm: 4 },
  { suburb: "Fitzroy", postcode: "3065", distanceFromCbdKm: 3 },
  { suburb: "Collingwood", postcode: "3066", distanceFromCbdKm: 3.5 },
  { suburb: "Carlton", postcode: "3053", distanceFromCbdKm: 2.5 },
  { suburb: "Brunswick", postcode: "3056", distanceFromCbdKm: 6 },
  { suburb: "Brunswick East", postcode: "3057", distanceFromCbdKm: 6.5 },
  { suburb: "Northcote", postcode: "3070", distanceFromCbdKm: 7 },
  { suburb: "Preston", postcode: "3072", distanceFromCbdKm: 9 },
  { suburb: "St Kilda", postcode: "3182", distanceFromCbdKm: 6 },
  { suburb: "St Kilda East", postcode: "3183", distanceFromCbdKm: 7 },
  { suburb: "Elwood", postcode: "3184", distanceFromCbdKm: 8 },
  { suburb: "Prahran", postcode: "3181", distanceFromCbdKm: 5 },
  { suburb: "Windsor", postcode: "3181", distanceFromCbdKm: 5.5 },
  { suburb: "Toorak", postcode: "3142", distanceFromCbdKm: 6 },
  { suburb: "Hawthorn", postcode: "3122", distanceFromCbdKm: 7 },
  { suburb: "Camberwell", postcode: "3124", distanceFromCbdKm: 9 },
  { suburb: "Kew", postcode: "3101", distanceFromCbdKm: 7.5 },
  { suburb: "Brighton", postcode: "3186", distanceFromCbdKm: 11 },
  { suburb: "Bentleigh", postcode: "3204", distanceFromCbdKm: 14 },
  { suburb: "Bentleigh East", postcode: "3165", distanceFromCbdKm: 15 },
  { suburb: "Caulfield", postcode: "3162", distanceFromCbdKm: 9 },
  { suburb: "Malvern", postcode: "3144", distanceFromCbdKm: 8 },
  { suburb: "Glen Iris", postcode: "3146", distanceFromCbdKm: 10 },
  { suburb: "Footscray", postcode: "3011", distanceFromCbdKm: 5.5 },
  { suburb: "Yarraville", postcode: "3013", distanceFromCbdKm: 7 },
  { suburb: "Williamstown", postcode: "3016", distanceFromCbdKm: 9 },
  { suburb: "Sunshine", postcode: "3020", distanceFromCbdKm: 12 },
  { suburb: "Essendon", postcode: "3040", distanceFromCbdKm: 8 },
  { suburb: "Moonee Ponds", postcode: "3039", distanceFromCbdKm: 6.5 },
  { suburb: "Coburg", postcode: "3058", distanceFromCbdKm: 8.5 },
  { suburb: "Reservoir", postcode: "3073", distanceFromCbdKm: 12 },
  { suburb: "Heidelberg", postcode: "3084", distanceFromCbdKm: 12 },
  { suburb: "Box Hill", postcode: "3128", distanceFromCbdKm: 14 },
  { suburb: "Doncaster", postcode: "3108", distanceFromCbdKm: 15 },
  { suburb: "Ringwood", postcode: "3134", distanceFromCbdKm: 24 },
  { suburb: "Dandenong", postcode: "3175", distanceFromCbdKm: 30 },
  { suburb: "Frankston", postcode: "3199", distanceFromCbdKm: 40 },
  { suburb: "Werribee", postcode: "3030", distanceFromCbdKm: 32 },
  { suburb: "Point Cook", postcode: "3030", distanceFromCbdKm: 24 },
  { suburb: "Sunbury", postcode: "3429", distanceFromCbdKm: 39 },
  { suburb: "Craigieburn", postcode: "3064", distanceFromCbdKm: 26 },
  { suburb: "Pakenham", postcode: "3810", distanceFromCbdKm: 55 },
];

export function searchSuburbs(query: string): Suburb[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  return MELBOURNE_SUBURBS.filter(
    (s) => s.suburb.toLowerCase().includes(q) || s.postcode.startsWith(q)
  ).slice(0, 8);
}

// A "valid" address for this demo = free-text street details + a suburb chosen from the list
// (i.e. matched against MELBOURNE_SUBURBS). This is what AddressAutocomplete enforces.
export function findSuburb(suburbName: string, postcode: string): Suburb | undefined {
  return MELBOURNE_SUBURBS.find(
    (s) => s.suburb.toLowerCase() === suburbName.toLowerCase() && s.postcode === postcode
  );
}

export function isKnownSuburb(suburbText: string): boolean {
  const q = suburbText.trim().toLowerCase();
  return MELBOURNE_SUBURBS.some((s) => `${s.suburb} vic ${s.postcode}`.toLowerCase() === q);
}

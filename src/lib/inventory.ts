// Rules-based inventory estimator.
//
// Given a property type (bedrooms/bathrooms), returns a default list of items most homes of that
// size have. This mirrors the "Review your inventory" screen — the customer can remove anything
// that doesn't apply, which also feeds the price estimate.
//
// This is intentionally simple (a lookup table, not computer vision on photos). It's the fast,
// ~$0 way to ship the estimate flow now; a photo-based AI inventory scan is a good v2 upgrade
// once there's revenue to justify the extra dev time.

export interface PropertyDetails {
  propertyType: "studio" | "1br" | "2br" | "3br" | "4br+";
  bathrooms: number;
}

export const PROPERTY_LABELS: Record<PropertyDetails["propertyType"], string> = {
  studio: "Studio",
  "1br": "1 Bedroom apartment",
  "2br": "2 Bedroom apartment",
  "3br": "3 Bedroom house",
  "4br+": "4+ Bedroom house",
};

const BASE_ITEMS: Record<PropertyDetails["propertyType"], string[]> = {
  studio: [
    "1 queen bed",
    "1 sofa",
    "1 coffee table",
    "1 small dining table with 2 chairs",
    "1 refrigerator",
    "1 TV",
    "5–8 boxes",
  ],
  "1br": [
    "1 queen bed",
    "1 bedside table",
    "1 sofa",
    "1 coffee table",
    "1 dining table with 2 chairs",
    "1 refrigerator",
    "1 washing machine",
    "1 TV",
    "1 desk",
    "8–12 boxes",
  ],
  "2br": [
    "1 queen bed",
    "1 single bed",
    "2 bedside tables",
    "1 sofa",
    "1 coffee table",
    "1 dining table with 4 chairs",
    "1 refrigerator",
    "1 washing machine",
    "2 TVs",
    "1 desk",
    "1 bookshelf",
    "12–18 boxes",
  ],
  "3br": [
    "1 queen bed",
    "2 single beds",
    "3 bedside tables",
    "1 sofa (3-seater)",
    "1 armchair",
    "1 coffee table",
    "1 dining table with 6 chairs",
    "1 refrigerator",
    "1 washing machine",
    "1 dryer",
    "3 TVs",
    "1 desk",
    "2 bookshelves",
    "18–25 boxes",
  ],
  "4br+": [
    "2 queen beds",
    "2 single beds",
    "4 bedside tables",
    "1 sofa (3-seater)",
    "1 sofa (2-seater)",
    "1 coffee table",
    "1 dining table with 8 chairs",
    "1 refrigerator",
    "1 washing machine",
    "1 dryer",
    "4 TVs",
    "2 desks",
    "2 bookshelves",
    "25–35 boxes",
  ],
};

// Extra items added per bathroom beyond the first (mirrors, cabinets, etc. add a little bulk/time).
const PER_EXTRA_BATHROOM_ITEMS = ["1 bathroom cabinet", "1 mirror"];

export function estimateInventory(details: PropertyDetails): string[] {
  const items = [...BASE_ITEMS[details.propertyType]];
  const extraBathrooms = Math.max(0, details.bathrooms - 1);
  for (let i = 0; i < extraBathrooms; i++) {
    items.push(...PER_EXTRA_BATHROOM_ITEMS);
  }
  return items;
}

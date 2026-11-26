// Straight from the company profile, plus the page list. Anything showing a phone number, email or nav link reads it from here.
export const BUSINESS = "Myles Tours and Travel Safaris & Rentals";

export const CONTACT = {
  phone: "+254 793 627612",
  tel: "tel:+254793627612",
  whatsapp: "254793627612", // same line as the phone
  email: "mylestoursandtravelsafaris@gmail.com",
  city: "Nairobi, Kenya",
};

// The tours side of the site. Car hire is kept apart and reached through its own button.
export const NAV = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/why-myles", label: "Why Myles" },
] as const;

// The car hire filters, in this order. The home page sums the fleet up by them too.
export const VEHICLE_GROUPS = [
  ["car", "Cars"],
  ["4x4", "SUVs & 4x4s"],
  ["group", "Vans & buses"],
] as const;

// Nairobi firms price by the day in three steps, so the longer the hire, the less each day costs.
// Every vehicle's `rates` has one figure per band.
export const RATE_BANDS = [
  ["day", "1–6 days"],
  ["week", "7–29 days"],
  ["month", "30+ days"],
] as const;
export type RateBand = (typeof RATE_BANDS)[number][0];

export const bandFor = (days: number): RateBand => (days >= 30 ? "month" : days >= 7 ? "week" : "day");

// A chauffeur on any self-drive vehicle, per day. Nights away from Nairobi add their room and meals.
export const DRIVER_PER_DAY = 3000;

export type Vehicle = {
  slug: "vitz" | "fielder" | "sylphy" | "noah" | "x-trail" | "hiace" | "c-class" | "hilux" | "prado" | "land-cruiser" | "coaster" | "land-cruiser-v8";
  model: string;
  kind: string;
  group: (typeof VEHICLE_GROUPS)[number][0];
  goodFor: string;
  seats: number; // passengers, not counting whoever drives
  bags?: number; // suitcases; left out where it depends on how the vehicle is set up
  gearbox: "Manual" | "Automatic";
  fuel: "Diesel" | "Petrol";
  engine: string;
  fourByFour?: boolean;
  driverOnly?: boolean; // only goes out with one of our drivers, whose day is already in the rate
  rates: Record<RateBand, number>; // KES per day
};

// Cheapest first, the order the car hire page lists them in. The Land Cruiser, Prado, HiAce, Coaster,
// C-Class and Sylphy are the ones pictured in the company profile; the rest fill the fleet out with
// what Nairobi firms usually hire. Specs are what these models usually come with in Kenya, and the
// rates are going Nairobi prices in late 2026, about 10% off by the week and 25% by the month.
// Check both against the real vehicles and Myles's own prices.
export const FLEET: readonly Vehicle[] = [
  { slug: "vitz", model: "Toyota Vitz", kind: "Compact hatchback", group: "car", goodFor: "Town errands, solo trips and tight Nairobi parking", seats: 4, bags: 1, gearbox: "Automatic", fuel: "Petrol", engine: "1.3 L", rates: { day: 3000, week: 2700, month: 2300 } },
  { slug: "fielder", model: "Toyota Fielder", kind: "Station wagon", group: "car", goodFor: "Airport runs with luggage, family visits and upcountry trips", seats: 4, bags: 3, gearbox: "Automatic", fuel: "Petrol", engine: "1.5 L", rates: { day: 4500, week: 4000, month: 3500 } },
  { slug: "sylphy", model: "Nissan Sylphy", kind: "Executive sedan", group: "car", goodFor: "Business trips, city runs and everyday hire", seats: 4, bags: 2, gearbox: "Automatic", fuel: "Petrol", engine: "1.8 L", rates: { day: 5500, week: 5000, month: 4200 } },
  { slug: "noah", model: "Toyota Noah", kind: "7-seat minivan", group: "group", goodFor: "Families, group airport pickups and weekends out of town", seats: 7, bags: 3, gearbox: "Automatic", fuel: "Petrol", engine: "2.0 L", rates: { day: 7500, week: 6800, month: 5800 } },
  { slug: "x-trail", model: "Nissan X-Trail", kind: "Mid-size SUV", group: "4x4", goodFor: "Upcountry drives, murram roads and family road trips", seats: 4, bags: 3, gearbox: "Automatic", fuel: "Petrol", engine: "2.0 L", rates: { day: 8000, week: 7200, month: 6000 } },
  { slug: "hiace", model: "Toyota HiAce", kind: "Tour van", group: "group", goodFor: "Group tours, safaris and airport shuttles", seats: 7, bags: 7, gearbox: "Manual", fuel: "Diesel", engine: "3.0 L", rates: { day: 11000, week: 10000, month: 8500 } },
  { slug: "c-class", model: "Mercedes-Benz C-Class", kind: "Luxury sedan", group: "car", goodFor: "VIP transfers, weddings and corporate guests", seats: 4, bags: 2, gearbox: "Automatic", fuel: "Petrol", engine: "2.0 L", rates: { day: 12000, week: 10800, month: 9000 } },
  { slug: "hilux", model: "Toyota Hilux Double Cab", kind: "Double-cab pickup", group: "4x4", goodFor: "Site visits, rough roads and carrying gear", seats: 4, bags: 4, gearbox: "Manual", fuel: "Diesel", engine: "2.4 L", fourByFour: true, rates: { day: 13000, week: 11700, month: 9800 } },
  { slug: "prado", model: "Toyota Land Cruiser Prado", kind: "Premium SUV", group: "4x4", goodFor: "Airport runs, executive trips and tarmac safaris", seats: 6, bags: 4, gearbox: "Automatic", fuel: "Diesel", engine: "2.8 L", fourByFour: true, rates: { day: 15000, week: 13500, month: 11000 } },
  { slug: "land-cruiser", model: "Toyota Land Cruiser", kind: "Safari 4x4", group: "4x4", goodFor: "Game drives, rough roads and the long way round", seats: 7, bags: 7, gearbox: "Manual", fuel: "Diesel", engine: "4.2 L", fourByFour: true, rates: { day: 18000, week: 16000, month: 13500 } },
  { slug: "coaster", model: "Toyota Coaster", kind: "Tour bus", group: "group", goodFor: "Conferences, events and big group travel", seats: 29, gearbox: "Manual", fuel: "Diesel", engine: "4.0 L", driverOnly: true, rates: { day: 25000, week: 22500, month: 19000 } },
  { slug: "land-cruiser-v8", model: "Toyota Land Cruiser V8", kind: "Luxury 4x4", group: "4x4", goodFor: "VIP travel, long drives and any road at all", seats: 7, bags: 4, gearbox: "Automatic", fuel: "Diesel", engine: "4.5 L V8", fourByFour: true, rates: { day: 25000, week: 22500, month: 19000 } },
];

// What a hire comes to. The cards, the booking sheet and the request message all use this one sum.
export function quote(car: Vehicle, days: number, withDriver: boolean) {
  const band = bandFor(days);
  const rate = car.rates[band];
  const driver = withDriver && !car.driverOnly ? DRIVER_PER_DAY * days : 0;
  return { band, rate, vehicle: rate * days, driver, total: rate * days + driver, saved: (car.rates.day - rate) * days };
}

export const kes = (amount: number) => `KES ${amount.toLocaleString("en-KE")}`;

// No backend yet: forms hand the visitor's mail app a ready-written email.
export const mailto = (subject: string, body: string) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

// WhatsApp opens with the message already typed out; the visitor only has to press send.
export const whatsapp = (text: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

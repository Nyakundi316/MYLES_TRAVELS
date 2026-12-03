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
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/why-myles", label: "Why Myles" },
] as const;

// The car hire classes, in the order the page lists them. Sorted by what people hire a vehicle for
// rather than its body shape, so the Prado and the V8 land in different places. A class with
// nothing in it is left off the page, which is why Economy is here before there's anything in it.
// The home page sums the fleet up by them too. Keys match `vehicle_group` in Supabase.
export const VEHICLE_GROUPS = [
  ["economy", "Economy", "Small, frugal and easy to park in town."],
  ["suv", "SUVs", "Sitting higher, with room for the family and the murram."],
  ["safari", "Safari & 4x4", "Prados, Fortuners and pop-top Land Cruisers for the parks and roads that aren't."],
  ["luxury", "Luxury SUVs", "Land Cruisers, Range Rovers and G-Wagons for VIPs, weddings and arriving properly."],
  ["saloon", "Saloons & convertibles", "From a business saloon to an open-top for the weekend."],
  ["group", "Vans & buses", "For the whole group. The Coaster comes with a driver."],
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

export type FleetPhoto = {
  src: string; // a path under public/ or a Supabase Storage URL
  alt: string;
  blur?: string;
  // stand-ins from Wikimedia Commons carry one; Myles's own photos don't need it
  credit?: { author: string; license: string; source: string; edited?: string };
};

// One row of the `vehicles` table, read in through app/fleet.ts.
export type Vehicle = {
  slug: string;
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
  photos: FleetPhoto[]; // cover first; can be empty until one is uploaded
};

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

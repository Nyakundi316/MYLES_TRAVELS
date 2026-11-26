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

export type Vehicle = {
  slug: "land-cruiser" | "prado" | "hiace" | "coaster" | "c-class" | "sylphy";
  model: string;
  kind: string;
  group: "4x4" | "group" | "sedan";
  goodFor: string;
  seats: number; // passengers, not counting whoever drives
  gearbox: "Manual" | "Automatic";
  fuel: "Diesel" | "Petrol";
  fourByFour?: boolean;
  driverOnly?: boolean; // only goes out with one of our drivers
  dayRate?: number; // KES; leave it out and the card says "on request"
};

// The six vehicles pictured in the company profile. The car hire desk and the home page both list them.
// Seats, gearbox and fuel are what these models usually come with in Kenya: check them against the
// real vehicles. Add a dayRate and the car hire card shows the price instead of "on request".
export const FLEET: readonly Vehicle[] = [
  { slug: "land-cruiser", model: "Toyota Land Cruiser", kind: "Safari 4x4", group: "4x4", goodFor: "Game drives, rough roads and the long way round", seats: 7, gearbox: "Manual", fuel: "Diesel", fourByFour: true },
  { slug: "prado", model: "Toyota Land Cruiser Prado", kind: "SUV", group: "4x4", goodFor: "Airport runs, executive trips and tarmac safaris", seats: 6, gearbox: "Automatic", fuel: "Diesel", fourByFour: true },
  { slug: "hiace", model: "Toyota HiAce", kind: "Tour van", group: "group", goodFor: "Group tours, safaris and airport shuttles", seats: 7, gearbox: "Manual", fuel: "Diesel" },
  { slug: "coaster", model: "Toyota Coaster", kind: "Tour bus", group: "group", goodFor: "Conferences, events and big group travel", seats: 29, gearbox: "Manual", fuel: "Diesel", driverOnly: true },
  { slug: "c-class", model: "Mercedes-Benz C-Class", kind: "Luxury sedan", group: "sedan", goodFor: "VIP transfers, weddings and corporate guests", seats: 4, gearbox: "Automatic", fuel: "Petrol" },
  { slug: "sylphy", model: "Nissan Sylphy", kind: "Executive sedan", group: "sedan", goodFor: "Business trips, city runs and everyday hire", seats: 4, gearbox: "Automatic", fuel: "Petrol" },
];

// No backend yet: forms hand the visitor's mail app a ready-written email.
export const mailto = (subject: string, body: string) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

// WhatsApp opens with the message already typed out; the visitor only has to press send.
export const whatsapp = (text: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

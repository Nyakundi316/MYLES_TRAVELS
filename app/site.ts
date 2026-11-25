// Straight from the company profile, plus the page list. Anything showing a phone number, email or nav link reads it from here.
export const BUSINESS = "Myles Tours and Travel Safaris & Rentals";

export const CONTACT = {
  phone: "+254 721 857107",
  tel: "tel:+254721857107",
  whatsapp: "254721857107", // same line, confirmed on WhatsApp
  email: "mylestoursandtravelsafaris@gmail.com",
  city: "Nairobi, Kenya",
};

// The tours side of the site. Car hire is kept apart and reached through its own button.
export const NAV = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/why-myles", label: "Why Myles" },
] as const;

// The six vehicles pictured in the company profile. The car hire desk and the home page both list them.
export const FLEET = [
  { model: "Toyota Land Cruiser", kind: "Safari 4x4", goodFor: "Game drives, rough roads and the long way round" },
  { model: "Toyota Land Cruiser Prado", kind: "SUV", goodFor: "Airport runs, executive trips and tarmac safaris" },
  { model: "Toyota HiAce", kind: "Tour van", goodFor: "Group tours, safaris and airport shuttles" },
  { model: "Toyota Coaster", kind: "Tour bus", goodFor: "Conferences, events and big group travel" },
  { model: "Mercedes-Benz C-Class", kind: "Luxury sedan", goodFor: "VIP transfers, weddings and corporate guests" },
  { model: "Nissan Sylphy", kind: "Executive sedan", goodFor: "Business trips, city runs and everyday hire" },
] as const;

// No backend yet: forms hand the visitor's mail app a ready-written email.
export const mailto = (subject: string, body: string) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

// WhatsApp opens with the message already typed out; the visitor only has to press send.
export const whatsapp = (text: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

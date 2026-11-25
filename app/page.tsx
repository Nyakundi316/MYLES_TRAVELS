import Herosection from "./components/Herosection";
import PopularPlaces from "./components/home/PopularPlaces";
import SeasonPlanner from "./components/home/SeasonPlanner";
import StartPlanning from "./components/home/StartPlanning";
import TwoDesks from "./components/home/TwoDesks";
import WhyMyles from "./components/home/WhyMyles";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { BUSINESS, CONTACT } from "./site";

const business = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: BUSINESS,
  description: "Tours, private and group safaris, airport transfers and vehicle hire across Kenya and East Africa.",
  telephone: CONTACT.phone,
  email: CONTACT.email,
  address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
  areaServed: ["Kenya", "East Africa"],
};

// The journey sells the feeling and ends on a quote request. What follows does the practical
// work, in the order a visitor asks: where could we go, can you do all of it (or just the car),
// when should we come, why you, and how do we start. The inner pages carry the detail.
export default function Home() {
  return (
    <>
      {/* fixed, so it rides the whole page rather than only the hero */}
      <SiteHeader overlay />
      <main id="top">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }} />
        <Herosection />
        <PopularPlaces />
        <TwoDesks />
        <SeasonPlanner />
        <WhyMyles />
        <StartPlanning />
      </main>
      <SiteFooter />
    </>
  );
}

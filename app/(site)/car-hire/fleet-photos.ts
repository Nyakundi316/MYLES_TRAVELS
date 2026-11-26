import type { Photo } from "@/app/components/hero/journey";
import type { Vehicle } from "../../site";
import landCruiser from "@/public/fleet/land-cruiser.jpg";
import prado from "@/public/fleet/prado.jpg";
import hiace from "@/public/fleet/hiace.jpg";
import coaster from "@/public/fleet/coaster.jpg";
import cClass from "@/public/fleet/c-class.jpg";
import sylphy from "@/public/fleet/sylphy.jpg";

// Same models from Wikimedia Commons, standing in until there are photos of Myles's own vehicles.
// Swap a file in public/fleet and its credit here; the cards pick both up.
export const FLEET_PHOTOS: Record<Vehicle["slug"], Photo> = {
  "land-cruiser": {
    src: landCruiser,
    alt: "A green pop-top safari Land Cruiser on the open plain at Amboseli, its doors open",
    credit: { author: "flightlog", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Roads_in_Kenya_17.jpg", edited: "cropped" },
  },
  prado: {
    src: prado,
    alt: "A white Toyota Land Cruiser Prado, seen from the front",
    credit: {
      author: "Tokumeigakarinoaoshima",
      license: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File:Toyota_LAND_CRUISER_PRADO_TX_(CBA-TRJ150W-GKTEK)_front.jpg",
      edited: "cropped",
    },
  },
  hiace: {
    src: hiace,
    alt: "A white pop-top HiAce safari van on a red dirt track while a lioness walks past",
    credit: { author: "Hlootus", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Hindrek_Lootus_20200228_162156.jpg", edited: "cropped" },
  },
  coaster: {
    src: coaster,
    alt: "A cream Toyota Coaster minibus with a black front",
    credit: { author: "Ypy31", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Toyota_Coaster_EX_XZB70.jpg", edited: "cropped" },
  },
  "c-class": {
    src: cClass,
    alt: "A white Mercedes-Benz C-Class saloon",
    credit: {
      author: "OSX",
      license: "Public domain",
      source: "https://commons.wikimedia.org/wiki/File:2015_Mercedes-Benz_C_200_(W_205)_sedan_(2015-07-03)_01.jpg",
      edited: "cropped",
    },
  },
  sylphy: {
    src: sylphy,
    alt: "A white Nissan Sylphy saloon parked in a car park",
    credit: { author: "Tokumeigakarinoaoshima", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Nissan_SYLPHY_S_(B17)_front.JPG", edited: "cropped" },
  },
};

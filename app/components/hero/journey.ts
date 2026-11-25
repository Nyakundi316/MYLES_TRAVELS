import type { StaticImageData } from "next/image";
import coast from "@/public/journey/coast-diani.jpg";
import pine from "@/public/journey/pine-canopy.webp";
import elephants from "@/public/journey/mara-elephants.jpg";
import gameDrive from "@/public/journey/mara-game-drive.jpg";
import clouds from "@/public/journey/cloud-bank.jpg";
import mountain from "@/public/journey/mount-kenya.jpg";
import sunset from "@/public/journey/mara-sunset.jpg";
import amboseli from "@/public/journey/amboseli-kilimanjaro.jpg";
import nakuru from "@/public/journey/nakuru-flamingos.jpg";
import tsavo from "@/public/journey/tsavo-red-elephant.jpg";

export type Photo = {
  src: StaticImageData;
  alt: string;
  // Wikimedia Commons. CC BY / BY-SA need the author, licence and a link wherever the photo shows.
  credit: { author: string; license: string; source: string; edited?: string };
};

export const PHOTOS = {
  coast: {
    src: coast,
    alt: "Casuarina trees leaning over Diani Beach, with a dhow on the shore",
    credit: { author: "FredD", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Diani_beach.JPG", edited: "mirrored" },
  },
  pine: {
    src: pine,
    alt: "",
    credit: { author: "Wilfredor", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Pine_branches_against_a_white_sky,_Quebec_City.jpg", edited: "cut out" },
  },
  elephants: {
    src: elephants,
    alt: "A family of five elephants walking through golden grass in the Maasai Mara",
    credit: {
      author: "Ray in Manila",
      license: "CC BY 2.0",
      source: "https://commons.wikimedia.org/wiki/File:Gentle_Giants,_A_Family_of_Five_Elephants_in_Maasai_Mara_-_Flickr_-_._Ray_in_Manila.jpg",
    },
  },
  gameDrive: {
    src: gameDrive,
    alt: "Travellers in a pop-top safari vehicle watching a lioness in the long grass",
    credit: {
      author: "Daniel Case",
      license: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File:Lioness_and_safari_vehicle_in_Maasai_Mara_National_Reserve,_Kenya.jpg",
      edited: "mirrored",
    },
  },
  clouds: {
    src: clouds,
    alt: "",
    credit: { author: "Bouffi omar", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:(Above_the_clouds_).jpg", edited: "cropped" },
  },
  mountain: {
    src: mountain,
    alt: "The glaciated peaks of Mount Kenya rising out of the clouds above the moorland",
    credit: { author: "Galkey", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Mount_Kenya_Peaks.jpg" },
  },
  sunset: {
    src: sunset,
    alt: "The sun going down red behind a lone acacia on the plains of the Maasai Mara",
    credit: { author: "Daniel Case", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Sunset_and_acacia_tree,_Maasai_Mara,_Kenya.jpg" },
  },
  amboseli: {
    src: amboseli,
    alt: "A herd of elephants grazing in Amboseli, with snow-capped Kilimanjaro behind the acacias",
    credit: { author: "Ninaras", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Amboseli_National_Park_and_Mt._Kilimanjaro.jpg" },
  },
  nakuru: {
    src: nakuru,
    alt: "Thousands of pink flamingos feeding in the shallows of Lake Nakuru",
    credit: { author: "Bett Duncan", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Flamingos_near_the_lake_nakuru_banks.jpg" },
  },
  tsavo: {
    src: tsavo,
    alt: "An elephant coated in Tsavo’s red dust, flinging more of it over its shoulder",
    credit: { author: "Byrdyak", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Red_elephant_in_dirt.jpg" },
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;

// Road distances are rounded; positions on the route bar are km / 1,230. After Mount Kenya the
// journey hands over to the evening finale, which is the visitor's trip rather than a stop.
export const STOPS = [
  { key: "coast", name: "Diani", place: "Diani Beach", km: 0, day: 1, note: "low tide" },
  { key: "bush", name: "Tsavo", place: "Tsavo", km: 260, day: 2, note: "33°, dusty" },
  { key: "mara", name: "Mara", place: "Maasai Mara", km: 790, day: 4, note: "game drive" },
  { key: "mountain", name: "Mt Kenya", place: "Mount Kenya", km: 1230, day: 8, note: "4,985 m" },
] as const;

export type StopKey = (typeof STOPS)[number]["key"];

// Sample routes, not fixed packages: every trip is quoted to the group.
export const TRIPS = {
  mara: {
    eyebrow: "Km 790 · Maasai Mara National Reserve",
    title: "Lions before breakfast.",
    body: "Dawn and dusk game drives in a Land Cruiser with your own driver-guide. Private or with a small group, for as many nights as you like.",
    facts: [["Ideal stay", "3 – 4 days"], ["Vehicle", "Land Cruiser"], ["Best months", "Jul – Oct"]],
    cta: "Plan a Mara safari",
  },
  mountain: {
    eyebrow: "Km 1,230 · Point Lenana, 4,985 m",
    title: "Above the clouds by day three.",
    body: "We drive you to the trailhead, book the huts and the mountain crew, and are waiting with the engine running when you come down.",
    facts: [["Ideal stay", "5 days"], ["Summit", "4,985 m"], ["Best months", "Jan – Feb"]],
    cta: "Plan the climb",
  },
} as const;

export type TripKey = keyof typeof TRIPS;

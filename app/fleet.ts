import { createClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";
import type { Vehicle } from "./site";

type PhotoRow = {
  src: string;
  alt: string;
  blur: string | null;
  credit_author: string | null;
  credit_license: string | null;
  credit_source: string | null;
  credit_edited: string | null;
};

type VehicleRow = {
  slug: string;
  model: string;
  kind: string;
  vehicle_group: Vehicle["group"];
  good_for: string;
  seats: number;
  bags: number | null;
  gearbox: Vehicle["gearbox"];
  fuel: Vehicle["fuel"];
  engine: string;
  four_by_four: boolean;
  driver_only: boolean;
  rate_day: number;
  rate_week: number;
  rate_month: number;
  vehicle_photos: PhotoRow[];
};

// The fleet lives in Supabase (supabase/migrations has the schema and the seed). Cached and shared
// by every page that lists it, so an edit in the dashboard reaches the site within a minute or so.
export async function getFleet(): Promise<Vehicle[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("fleet");

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local to load the fleet.");

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { data, error } = await supabase
    .from("vehicles")
    .select(
      "slug, model, kind, vehicle_group, good_for, seats, bags, gearbox, fuel, engine, four_by_four, driver_only, rate_day, rate_week, rate_month, " +
        "vehicle_photos (src, alt, blur, credit_author, credit_license, credit_source, credit_edited)",
    )
    .order("rate_day")
    .order("model")
    .order("position", { referencedTable: "vehicle_photos" });
  if (error) throw new Error(`Couldn't load the fleet from Supabase: ${error.message}`);

  return (data as unknown as VehicleRow[]).map((row) => ({
    slug: row.slug,
    model: row.model,
    kind: row.kind,
    group: row.vehicle_group,
    goodFor: row.good_for,
    seats: row.seats,
    bags: row.bags ?? undefined,
    gearbox: row.gearbox,
    fuel: row.fuel,
    engine: row.engine,
    fourByFour: row.four_by_four,
    driverOnly: row.driver_only,
    rates: { day: row.rate_day, week: row.rate_week, month: row.rate_month },
    photos: row.vehicle_photos.map((photo) => ({
      src: photo.src,
      alt: photo.alt,
      blur: photo.blur ?? undefined,
      credit:
        photo.credit_author && photo.credit_license && photo.credit_source
          ? { author: photo.credit_author, license: photo.credit_license, source: photo.credit_source, edited: photo.credit_edited ?? undefined }
          : undefined,
    })),
  }));
}

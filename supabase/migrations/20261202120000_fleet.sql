-- The car hire fleet. The site reads it through app/fleet.ts and lists it by class, cheapest first,
-- so a new vehicle only needs a row here (and at least one photo) to show up. Safe to run again: the
-- tables are created once and the seed rows are upserted by slug.

-- vehicle_group is the class the page files a vehicle under. The keys and their order on the page
-- live in VEHICLE_GROUPS in app/site.ts; a new class needs adding there and in this check.
create table if not exists public.vehicles (
  slug          text primary key check (slug ~ '^[a-z0-9-]+$'),
  model         text not null,
  kind          text not null,
  vehicle_group text not null check (vehicle_group in ('economy', 'saloon', 'suv', 'safari', 'luxury', 'group')),
  good_for      text not null,
  seats         smallint not null check (seats > 0), -- passengers, not counting whoever drives
  bags          smallint check (bags > 0),           -- null where it depends on how the vehicle is set up
  gearbox       text not null check (gearbox in ('Manual', 'Automatic')),
  fuel          text not null check (fuel in ('Diesel', 'Petrol')),
  engine        text not null,
  four_by_four  boolean not null default false,
  driver_only   boolean not null default false,      -- only goes out with one of our drivers, whose day is in the rate
  -- KES per day for 1–6, 7–29 and 30+ days
  rate_day      integer not null check (rate_day > 0),
  rate_week     integer not null check (rate_week > 0 and rate_week <= rate_day),
  rate_month    integer not null check (rate_month > 0 and rate_month <= rate_week),
  listed        boolean not null default true,       -- untick to take a vehicle off the site without losing it
  created_at    timestamptz not null default now()
);

create table if not exists public.vehicle_photos (
  id            bigint generated always as identity primary key,
  vehicle_slug  text not null references public.vehicles (slug) on update cascade on delete cascade,
  position      smallint not null default 0,         -- lowest is the cover
  -- a path under public/ on the site (/fleet/prado-1.jpg) or a full URL from the `fleet` storage bucket
  src           text not null,
  alt           text not null,
  blur          text,                                -- tiny data URL shown while the photo loads
  -- only for photos that aren't Myles's own; CC BY / BY-SA need all of these wherever the photo shows
  credit_author  text,
  credit_license text,
  credit_source  text,
  credit_edited  text
);

create index if not exists vehicle_photos_vehicle_slug_position_idx on public.vehicle_photos (vehicle_slug, position);

-- Anyone can read what's listed; changes go through the dashboard.
alter table public.vehicles enable row level security;
alter table public.vehicle_photos enable row level security;

drop policy if exists "Listed vehicles are public" on public.vehicles;
create policy "Listed vehicles are public" on public.vehicles
  for select to anon, authenticated using (listed);

drop policy if exists "Photos of listed vehicles are public" on public.vehicle_photos;
create policy "Photos of listed vehicles are public" on public.vehicle_photos
  for select to anon, authenticated
  using (exists (select 1 from public.vehicles v where v.slug = vehicle_slug and v.listed));

grant select on public.vehicles, public.vehicle_photos to anon, authenticated;

-- Photos of Myles's own vehicles go here. Upload one, copy its public URL into a vehicle_photos row.
insert into storage.buckets (id, name, public)
values ('fleet', 'fleet', true)
on conflict (id) do nothing;


-- Until 3 Dec 2026 the classes were car / 4x4 / group. A database from before then still has that
-- check, so it comes off while the seed below re-files every vehicle, and goes back on after it.
alter table public.vehicles drop constraint if exists vehicles_vehicle_group_check;

-- Myles's own fleet, from the photos in "All vehicle" at the project root, one row per model rather than per vehicle.
-- The Sylphy and the Coaster are in the company profile but not in those photos, so they keep a stand-in.
-- Specs are what these models usually come with in Kenya and the rates are going Nairobi prices in
-- late 2026, about 10% off by the week and 25% by the month: check both against Myles's own.
insert into public.vehicles
  (slug, model, kind, vehicle_group, good_for, seats, bags, gearbox, fuel, engine, four_by_four, driver_only, rate_day, rate_week, rate_month)
values
  ('sylphy',            'Nissan Sylphy',             'Executive saloon',     'saloon', 'Business trips, city runs and everyday hire',                      4,  2,    'Automatic', 'Petrol', '1.8 L',    false, false,  5500,  5000,  4200),
  ('rav4',              'Toyota RAV4',               'Compact SUV',          'suv',    'Weekends away, Naivasha runs and roads with a few potholes',       4,  3,    'Automatic', 'Petrol', '2.0 L',    false, false,  7000,  6300,  5300),
  ('x-trail',           'Nissan X-Trail',            'Mid-size SUV',         'suv',    'Upcountry drives, murram roads and family road trips',             4,  3,    'Automatic', 'Petrol', '2.0 L',    false, false,  8000,  7200,  6000),
  ('cx-5',              'Mazda CX-5',                'Compact SUV',          'suv',    'Town, upcountry trips and long drives in comfort',                 4,  3,    'Automatic', 'Diesel', '2.2 L',    false, false,  8000,  7200,  6000),
  ('hiace',             'Toyota HiAce',              'Passenger van',        'group',  'Group tours, staff transport and airport shuttles',                7,  7,    'Manual',    'Diesel', '3.0 L',    false, false, 11000, 10000,  8500),
  ('c-class',           'Mercedes-Benz C-Class',     'Luxury saloon',        'saloon', 'VIP transfers, weddings and corporate guests',                     4,  2,    'Automatic', 'Petrol', '2.0 L',    false, false, 12000, 10800,  9000),
  ('fortuner',          'Toyota Fortuner',           '7-seat SUV',           'safari', 'Upcountry trips, rough roads and family safaris',                  6,  3,    'Automatic', 'Diesel', '2.8 L',    true,  false, 12000, 10800,  9000),
  ('hilux',             'Toyota Hilux Double Cab',   'Double-cab pickup',    'safari', 'Site visits, rough roads and carrying gear',                       4,  4,    'Automatic', 'Diesel', '2.8 L',    true,  false, 13000, 11700,  9800),
  ('prado',             'Toyota Land Cruiser Prado', 'Premium SUV',          'safari', 'Airport runs, executive trips and tarmac safaris',                 6,  4,    'Automatic', 'Diesel', '2.8 L',    true,  false, 15000, 13500, 11000),
  ('e-class',           'Mercedes-Benz E-Class',     'Executive saloon',     'saloon', 'Diplomatic and VIP transfers, weddings and board-level guests',    4,  2,    'Automatic', 'Petrol', '2.0 L',    false, false, 18000, 16200, 13500),
  ('land-cruiser',      'Toyota Land Cruiser',       'Pop-top safari 4x4',   'safari', 'Game drives, rough roads and the long way round',                  7,  7,    'Manual',    'Diesel', '4.2 L',    true,  false, 18000, 16000, 13500),
  ('slk',               'Mercedes-Benz SLK',         'Two-seat convertible', 'saloon', 'Weddings, weekends away and the coast road with the roof down',    1,  1,    'Automatic', 'Petrol', '2.0 L',    false, false, 25000, 22500, 19000),
  ('land-cruiser-v8',   'Toyota Land Cruiser V8',    'Luxury 4x4',           'luxury', 'VIP travel, long drives and any road at all',                      7,  4,    'Automatic', 'Diesel', '4.5 L V8', true,  false, 25000, 22500, 19000),
  ('coaster',           'Toyota Coaster',            'Tour bus',             'group',  'Conferences, events and big group travel',                         29, null, 'Manual',    'Diesel', '4.0 L',    false, true,  25000, 22500, 19000),
  ('range-rover',       'Range Rover Sport',         'Luxury SUV',           'luxury', 'Weddings, VIP guests and arriving somewhere in style',             4,  3,    'Automatic', 'Diesel', '3.0 L V6', true,  false, 35000, 31500, 26500),
  ('bmw-x6',            'BMW X6',                    'Sports SUV',           'luxury', 'Weddings, shoots and making an entrance',                          4,  3,    'Automatic', 'Petrol', '3.0 L',    false, false, 35000, 31500, 26500),
  ('lexus-lx',          'Lexus LX 570',              'Luxury 4x4',           'luxury', 'Diplomatic and VIP travel, weddings and long-distance comfort',    7,  4,    'Automatic', 'Petrol', '5.7 L V8', true,  false, 40000, 36000, 30000),
  ('range-rover-vogue', 'Range Rover Vogue',         'Luxury SUV',           'luxury', 'Weddings, VIP guests and executive travel',                        4,  4,    'Automatic', 'Diesel', '4.4 L V8', true,  false, 45000, 40500, 34000),
  ('land-cruiser-300',  'Toyota Land Cruiser 300',   'Luxury 4x4',           'luxury', 'VIP travel, executive convoys and long drives on any road',        6,  4,    'Automatic', 'Diesel', '3.3 L V6', true,  false, 45000, 40500, 34000),
  ('g-class',           'Mercedes-Benz G-Class',     'Luxury off-roader',    'luxury', 'Weddings, VIP arrivals and shoots',                                4,  3,    'Automatic', 'Petrol', '4.0 L V8', true,  false, 80000, 72000, 60000)
on conflict (slug) do update set
  model = excluded.model, kind = excluded.kind, vehicle_group = excluded.vehicle_group, good_for = excluded.good_for,
  seats = excluded.seats, bags = excluded.bags, gearbox = excluded.gearbox, fuel = excluded.fuel, engine = excluded.engine,
  four_by_four = excluded.four_by_four, driver_only = excluded.driver_only,
  rate_day = excluded.rate_day, rate_week = excluded.rate_week, rate_month = excluded.rate_month;

-- Stand-ins from before the real photos came in. Taken off the site rather than deleted, so any that
-- Myles does run can be ticked back on in the dashboard (they'll need a photo).
update public.vehicles set listed = false
where slug in ('vitz', 'demio', 'axio', 'fielder', 'premio', 'mark-x', 'forester', 'harrier', 'noah', 'caravan', 'alphard');

-- Anything added in the dashboard under the old classes gets the nearest new one; move it after if it fits better elsewhere.
update public.vehicles
set vehicle_group = case vehicle_group when 'car' then 'saloon' when '4x4' then 'suv' end
where vehicle_group in ('car', '4x4');

alter table public.vehicles add constraint vehicles_vehicle_group_check
  check (vehicle_group in ('economy', 'saloon', 'suv', 'safari', 'luxury', 'group'));

-- Every photo the site serves from public/fleet. Running this again resets them, so a photo uploaded to
-- the `fleet` bucket (a full URL) is the way to add one that sticks.
delete from public.vehicle_photos where src like '/fleet/%';

-- Myles's own photos, so no credit needed. Position 0 is the cover.
insert into public.vehicle_photos (vehicle_slug, position, src, alt, blur)
values
  ('rav4', 0, '/fleet/rav4-1.jpg', 'A dark blue Toyota RAV4 on a paved forecourt, seen from the front',
    'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAADQAQCdASoIAAUABABoJZQCsAD0iDOrAAD+qd0aAiCYkS3WAKSmBcDhuaiogAAA'),
  ('rav4', 1, '/fleet/rav4-2.jpg', 'A white Toyota RAV4 parked by a building',
    'data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAACQAQCdASoIAAUABABoJZQAApexJoAA/ki84ScecGoE5w2prfkPJoce3tBBabiKAAA='),
  ('rav4', 2, '/fleet/rav4-3.jpg', 'The dark blue RAV4 from the side',
    'data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAACQAQCdASoIAAUABABoJZQAAuUuJngA/sEW0Iaog52QrlZWHqSrrCj0I/AAAA=='),
  ('rav4', 3, '/fleet/rav4-4.jpg', 'The dark blue RAV4 from behind',
    'data:image/webp;base64,UklGRjYAAABXRUJQVlA4ICoAAACwAQCdASoIAAUABABoJYwC7AD0HQ7YAP6IcAXrSPl9pGT1luRwD9LaAAA='),
  ('cx-5', 0, '/fleet/cx-5-1.jpg', 'A white Mazda CX-5 on a driveway lined with hedges',
    'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACQAQCdASoIAAUABABoJQBWABswFgAA/kdNmTHvlR4xa1K5Cps93wSIR93XAAAA'),
  ('cx-5', 1, '/fleet/cx-5-2.jpg', 'A dark blue Mazda CX-5 on an open road',
    'data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAACwAQCdASoIAAUABABoJZQCdADyfvaAAPhi8L1bGz9affpJ/o2ucYTeGTBiGRFXhwAAAA=='),
  ('cx-5', 2, '/fleet/cx-5-3.jpg', 'A black Mazda CX-5 parked on a gravel lane',
    'data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAACwAQCdASoIAAUABABoJYwAApyHDYKAAMwm8W/nqJ/qCdvMhKtX6/ivdF74XoJKQmlwAA=='),
  ('cx-5', 3, '/fleet/cx-5-4.jpg', 'A white Mazda CX-5 in a car park, seen from the front',
    'data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAACQAQCdASoIAAUABABoJZwAApexJoAAzjybqeh2EZtevVR5cfywBC491syk1d73P8AAAA=='),
  ('cx-5', 4, '/fleet/cx-5-5.jpg', 'A white Mazda CX-5 from behind',
    'data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAACwAQCdASoIAAUABABoJQBWACPtKD7AAP6KHCsDniflOJeiTaGMxv0AOKLzwW1B44JGsCogAAA='),
  ('x-trail', 0, '/fleet/x-trail-1.jpg', 'A grey Nissan X-Trail on a murram yard, seen from the front',
    'data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAACwAQCdASoIAAUABABoJQBOgB6T+gLwAP4nW5cokFLo7YD9V/OMql8xKCO+2eaAAAA='),
  ('x-trail', 1, '/fleet/x-trail-2.jpg', 'The grey X-Trail from a low angle',
    'data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAACwAQCdASoIAAUABABoJQBOgCLvXMSQAPseomE5diimsa+c31K6kJtwlomGiOXAAAA='),
  ('fortuner', 0, '/fleet/fortuner-1.jpg', 'A white Toyota Fortuner with a bull bar',
    'data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAACQAQCdASoIAAUABABoJZQAApexOdAA+8dbXODBKg19OgiwB5mykpEFWQAAAA=='),
  ('fortuner', 1, '/fleet/fortuner-2.jpg', 'A silver Toyota Fortuner with a bull bar, close up',
    'data:image/webp;base64,UklGRjYAAABXRUJQVlA4ICoAAACQAQCdASoIAAUABABoJZwAApz9zgAA/kmeFbuTgeny23Aj8SZoVUAAAAA='),
  ('fortuner', 2, '/fleet/fortuner-3.jpg', 'The white Fortuner with its front door open',
    'data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAADQAQCdASoIAAUABABoJZwCdAEOO/H0AAD+qOjJaTBAqpQvvIxxmJcjHeEBFlA8zNgAAA=='),
  ('hilux', 0, '/fleet/hilux-1.jpg', 'A black Toyota Hilux double cab with its doors open, parked by a hedge',
    'data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAACwAQCdASoIAAUABABoJaACdADze7mIAP40ceIzRpW2BIT2sMGU2QRMxr9IGvOC3WrVcmgAAAA='),
  ('prado', 0, '/fleet/prado-1.jpg', 'A black Toyota Land Cruiser Prado parked outside a building',
    'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACQAQCdASoIAAUABABoJZwAAlj8tHAA/nNGRLmEED9GcUmI41u9M6jvAFwCHsAA'),
  ('prado', 1, '/fleet/prado-2.jpg', 'A white Toyota Land Cruiser Prado on a dealership forecourt',
    'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACwAQCdASoIAAUABABoJZQC7ADyfwCwAPjZ+RoqqAzhyeq9w/VWeQkby1msAAAA'),
  ('prado', 2, '/fleet/prado-3.jpg', 'A black Prado, seen close up from the front',
    'data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAACwAQCdASoIAAUABABoJYwAAveDFU9gAP22S6nIticuOAPbB6Dl40THyAAh3etgAAA='),
  ('prado', 3, '/fleet/prado-4.jpg', 'Two black Prados parked along a wall',
    'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACwAQCdASoIAAUABABoJQBOgCHXYJAAAP7NHDIs3zKT0W9s13Lk6t0K8Wa8QAAA'),
  ('prado', 4, '/fleet/prado-5.jpg', 'A black Prado from behind',
    'data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAACwAQCdASoIAAUABABoJQBOgCHgGACwAP5EniTsID5v74WSAfLSuhKaRrPB0aiwAAA='),
  ('land-cruiser', 0, '/fleet/land-cruiser-1.jpg', 'A green pop-top safari Land Cruiser in a car park',
    'data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAACwAQCdASoIAAUABABoJYwCsAEOZ0BAAP5+V53Ja3cWkJA//lBNsstOPEAAAA=='),
  ('land-cruiser', 1, '/fleet/land-cruiser-2.jpg', 'A green safari Land Cruiser with a roof rack, seen from the front',
    'data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAACwAQCdASoIAAUABABoJQBOgB5vdqIAAP5DjUkj2hagyoHwj8NWexqEg8BfxUQQUSJiAAAA'),
  ('land-cruiser', 2, '/fleet/land-cruiser-3.jpg', 'A green safari Land Cruiser with a bull bar and a snorkel',
    'data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAACQAQCdASoIAAUABABoJYwAAlJ6bAAA/XgzegDWwaw1NG4ODtI5w9A1VLkkBpYCAAA='),
  ('land-cruiser', 3, '/fleet/land-cruiser-4.jpg', 'Inside a safari Land Cruiser: rows of seats under the pop-top roof',
    'data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAADQAQCdASoIAAUABABoJYwCdAD0PnuaAAD+iJSGphtGwmbZLUfV1WojyyEojGloAAA='),
  ('land-cruiser-v8', 0, '/fleet/land-cruiser-v8-1.jpg', 'A black Toyota Land Cruiser V8 parked by a hedge',
    'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACwAQCdASoIAAUABABoJZwAAxeYeRUAAP2Ul0KtE3iccDkNiAZBbFYAZF1CgAAA'),
  ('land-cruiser-v8', 1, '/fleet/land-cruiser-v8-2.jpg', 'The front of a black Land Cruiser V8',
    'data:image/webp;base64,UklGRjYAAABXRUJQVlA4ICoAAACwAQCdASoIAAUABABoJZwC7ADx+JeAAP4+Aak0xIQlRRd3umMZOTQwAAA='),
  ('land-cruiser-300', 0, '/fleet/land-cruiser-300-1.jpg', 'A black Toyota Land Cruiser 300 on a paved driveway',
    'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACQAQCdASoIAAUABABoJZQAApez4sAA/sBexzKX4aULZ6qGtKQHMS/JpgEEj4AA'),
  ('land-cruiser-300', 1, '/fleet/land-cruiser-300-2.jpg', 'The grille of a white Land Cruiser 300',
    'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACwAQCdASoIAAUABABoJQBWABuoyU1AAP4+QASugqvaxzUEZ7qOnfSXp/8SAAAA'),
  ('land-cruiser-300', 2, '/fleet/land-cruiser-300-3.jpg', 'A white Land Cruiser 300 from behind',
    'data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAACQAQCdASoIAAUABABoJQBOgB5P3tAA/cKtYSSAtJvhYulZWBmiLWjiiUdJkjJnetBliAAA'),
  ('lexus-lx', 0, '/fleet/lexus-lx-1.jpg', 'A black Lexus LX 570 parked by a garden',
    'data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAACQAQCdASoIAAUABABoJZwAAuUvfwAA/nk5PatsPtsgMWjI0G+Huy8txQAAAA=='),
  ('lexus-lx', 1, '/fleet/lexus-lx-2.jpg', 'A grey Lexus LX 570, seen from the front',
    'data:image/webp;base64,UklGRjQAAABXRUJQVlA4ICgAAADQAQCdASoIAAUABABoJZwAAxZhM5/wAAD+0etfg546J9efp0aBAAAA'),
  ('lexus-lx', 2, '/fleet/lexus-lx-3.jpg', 'The black LX 570 from behind',
    'data:image/webp;base64,UklGRjQAAABXRUJQVlA4ICgAAACQAQCdASoIAAUABABoJZwAApZCFgAA/qFy7KtWtutQggyNL1WJdgAA'),
  ('lexus-lx', 3, '/fleet/lexus-lx-4.jpg', 'The LX 570''s leather interior and dashboard',
    'data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAACQAQCdASoIAAUABABoJZQAAuWt2ogAy08AHVyjcX5dorCLHEGM1V9yG5UROeEAAAA='),
  ('range-rover-vogue', 0, '/fleet/range-rover-vogue-1.jpg', 'A white Range Rover Vogue from the side, on a wet forecourt',
    'data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAACwAQCdASoIAAUABABoJQBOgCHM/k4AAPYrAPigvd2Z1L3MNzsBSCAKaUQSJHrAAAA='),
  ('range-rover-vogue', 1, '/fleet/range-rover-vogue-2.jpg', 'A grey Range Rover Vogue, seen from the front',
    'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAABwAQCdASoIAAUABABoJYwAAkq9uAD7nVkAQ6HZiBSJ5z9Vj3/XWDx4yvg3QDgA'),
  ('range-rover-vogue', 2, '/fleet/range-rover-vogue-3.jpg', 'The grey Range Rover Vogue from behind',
    'data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAACwAQCdASoIAAUABABoJQBOgCPwUfNAAP2VD+KFxCNrhS3OfEDVIBj3eAoKoXAAAAA='),
  ('range-rover', 0, '/fleet/range-rover-1.jpg', 'A black Range Rover Sport with its lights on',
    'data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAACQAQCdASoIAAUABABoJaQAApZCFgAA/ubKpr6XSrAMqacVyXx9V8W26LAAAA=='),
  ('bmw-x6', 0, '/fleet/bmw-x6-1.jpg', 'A white BMW X6 with every door open, showing a red interior',
    'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACwAQCdASoIAAUABABoJZQCw7Dzes/gAP5AKviIJ1x58HW8DPua5ZXqHBhDgAAA'),
  ('bmw-x6', 1, '/fleet/bmw-x6-2.jpg', 'The BMW X6''s red leather seats and dashboard',
    'data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADQAQCdASoIAAUABABoJbACdAD5djp5wAD+29fQWYEb+savIfz6GZzVbToW5OxmlCx7/69znu/8Ke+tgAA='),
  ('g-class', 0, '/fleet/g-class-1.jpg', 'A black Mercedes-Benz G-Class with a Brabus grille',
    'data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAACwAQCdASoIAAUABABoJZwAAlw+lr4AAP11dG9L+/Uy+bkGx2sTlNiZgAAAAA=='),
  ('g-class', 1, '/fleet/g-class-2.jpg', 'A white Mercedes-Benz G-Class on a forecourt',
    'data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADwAQCdASoIAAUABABoJYwCdH8AFbMpOAAA+PuVso8UjH2q6rh4lJSyvtXBVrBiInqd5MsAAAA='),
  ('g-class', 2, '/fleet/g-class-3.jpg', 'A dark grey Mercedes-Benz G-Class outside a house',
    'data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADwAQCdASoIAAUABABoJbACdAEWUNQXrAAA/jOB4G8yDYxpcOOI6hK2ktQRnU32TelyxN6GRGYd9pWAAAA='),
  ('g-class', 3, '/fleet/g-class-4.jpg', 'The black G-Class from behind, its spare wheel on the tailgate',
    'data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAACQAQCdASoIAAUABABoJZQAApexJoAAzj5YeRJTowcDlkXsgoa6Bg6I5bmQAA=='),
  ('e-class', 0, '/fleet/e-class-1.jpg', 'A grey Mercedes-Benz E-Class on an open road',
    'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAADQAQCdASoIAAUABABoJZQCw7D0QV0SgAD+iI6kG9zHi1Ol9yXfCVJIUcPv3gAA'),
  ('e-class', 1, '/fleet/e-class-2.jpg', 'A dark blue Mercedes-Benz E-Class with its lights on',
    'data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAACwAQCdASoIAAUABABoJZwAAxZYYLLAAP7mxjVW6bph1ubZfpK7MqSe0DgAAA=='),
  ('e-class', 2, '/fleet/e-class-3.jpg', 'A black Mercedes-Benz E-Class outside a restaurant',
    'data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAADQAQCdASoIAAUABABoJZACdAD0klwzAAD+J6NgxcWwwkqwPPteP9OJelJs9LTYnSW/kAAA'),
  ('e-class', 3, '/fleet/e-class-4.jpg', 'The dark blue E-Class from the side',
    'data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAACwAQCdASoIAAUABABoJYwCdADZkPFAAP7SVwPR8w2aL3vA3YD7ur8ttCOX6VCFLWY0bQAA'),
  ('e-class', 4, '/fleet/e-class-5.jpg', 'A white Mercedes-Benz E-Class on a brick driveway',
    'data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADQAQCdASoIAAUABABoJYgCdAD0l+wZIAD+QS/zFZyQLS7ZAyxVyrP2oN3GMLBrUkMpohawAAA='),
  ('c-class', 0, '/fleet/c-class-1.jpg', 'A white Mercedes-Benz C-Class, seen from the front',
    'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAADQAQCdASoIAAUABABoJQBOgB6H5zDaAAD+GfVEtlyg3agevi5V9tL5iUDMBAAA'),
  ('c-class', 1, '/fleet/c-class-2.jpg', 'The white C-Class parked on grass',
    'data:image/webp;base64,UklGRjQAAABXRUJQVlA4ICgAAACwAQCdASoIAAUABABoJQBOgCPP/0dwAP4+KAknt+s/LulF5B1OrkAA'),
  ('slk', 0, '/fleet/slk-1.jpg', 'A silver Mercedes-Benz SLK with the roof down',
    'data:image/webp;base64,UklGRjYAAABXRUJQVlA4ICoAAACQAQCdASoIAAUABABoJZwAAqrAYWAAzJjv7bOmvUZ1lYaFtA7rPeEAAAA='),
  ('slk', 1, '/fleet/slk-2.jpg', 'The silver SLK convertible in a car park',
    'data:image/webp;base64,UklGRjYAAABXRUJQVlA4ICoAAACQAQCdASoIAAUABABoJZwAApez2+AA/s3pMJEt/M0R2gb+pOI/ew4EAAA='),
  ('hiace', 0, '/fleet/hiace-1.jpg', 'A white Toyota HiAce van parked by a brick building',
    'data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAACQAQCdASoIAAUABABoJZQAApeogAAA/oQWChVPSnELwBc4j/lMux70u4UAAA=='),
  ('hiace', 1, '/fleet/hiace-2.jpg', 'The white HiAce, seen from the front',
    'data:image/webp;base64,UklGRjYAAABXRUJQVlA4ICoAAACQAQCdASoIAAUABABoJZwAApplJwAA/byGv1NlYleyF9uep23v1aQAAAA=');

-- Wikimedia Commons stand-ins for the two models not in the photos yet; delete them once there are real ones.
insert into public.vehicle_photos (vehicle_slug, position, src, alt, blur, credit_author, credit_license, credit_source, credit_edited)
values
  ('sylphy', 0, '/fleet/sylphy.jpg', 'A white Nissan Sylphy saloon parked in a car park',
    'data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAACwAQCdASoIAAUAAkA4JaQAAvdYBDQAAPww5H5cWXkw4t8u905yYPOmhBanG8p+kRIAAA==',
    'Tokumeigakarinoaoshima', 'CC0', 'https://commons.wikimedia.org/wiki/File:Nissan_SYLPHY_S_(B17)_front.JPG', 'cropped'),
  ('coaster', 0, '/fleet/coaster.jpg', 'A cream Toyota Coaster minibus with a black front',
    'data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADQAQCdASoIAAUAAkA4JYwCdAEO2pOd0AD5DupSQXO0yQUX145YnIxE9QueKVb+3YWjmYAEkAA=',
    'Ypy31', 'CC0', 'https://commons.wikimedia.org/wiki/File:Toyota_Coaster_EX_XZB70.jpg', 'cropped');

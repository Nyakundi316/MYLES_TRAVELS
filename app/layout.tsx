import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Roboto is self-hosted, Latin subset only (next/font/google also pulls the other subsets, and those
// kept timing out and failing the build). It's the variable cut, so the in-between weights the calm
// type scale in globals.css asks for render as set; the italic is for the <em> lines in the headings.
const roboto = localFont({
  variable: "--font-roboto",
  src: [
    { path: "./fonts/roboto-latin.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/roboto-latin-italic.woff2", weight: "100 900", style: "italic" },
  ],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Myles Tours and Travel · Safaris & Rentals in Kenya",
    template: "%s · Myles Tours and Travel",
  },
  description:
    "Nairobi-based tours, private and group safaris, airport transfers and vehicle hire across Kenya and East Africa. Land Cruisers, Prados, tour vans and Coasters with experienced driver-guides.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

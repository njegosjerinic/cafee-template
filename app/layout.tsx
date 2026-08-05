import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bašta u centru | Kafe i restoran u Vrbasu",
  description: "Dobra hrana, odlična kafa i opuštena atmosfera u samom centru Vrbasa.",
  icons: { icon: "/favicon.svg" },
  openGraph: { title: "Bašta u centru", description: "Ukus koji okuplja.", images: ["/images/basta-hero.jpg"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<Analytics /></body></html>;
}

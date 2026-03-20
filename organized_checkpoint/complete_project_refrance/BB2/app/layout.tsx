import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Brewing Brothers — Organic Juice | Orangevale, CA",
  description: "Farm-fresh cold-pressed organic juice. Order online for USA shipping or reserve local pickup in Orangevale, California.",
  keywords: "organic juice, cold pressed, Orangevale, California, farm fresh, small batch",
  openGraph: {
    title: "Brewing Brothers — Organic Juice",
    description: "Farm-fresh cold-pressed organic juice. USA shipping + Orangevale pickup.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

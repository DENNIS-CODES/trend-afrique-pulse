import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TrendWall by FAYDAfrica",
  description:
    "TrendWall is a live mosaic of African fashion trends by country, curated for designers and brands.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

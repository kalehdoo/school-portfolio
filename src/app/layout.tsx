import type { Metadata } from "next";
import "@fontsource-variable/literata";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Laxmi Katoch Portfolio | Sectors of the Indian Economy",
  description:
    "A classroom field guide to the Class 10 Economics chapter on sectors, GDP, GVA and employment.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="font-loaded">{children}</body>
    </html>
  );
}

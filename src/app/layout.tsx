import type { Metadata } from "next";
import "@fontsource-variable/nunito";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Laxmi Katoch Workshop | Class 10 Learning",
  description:
    "Explore colorful, classroom-ready lessons from Laxmi Katoch Workshop.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="font-loaded">{children}</body>
    </html>
  );
}

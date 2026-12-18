import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Noto_Serif_Myanmar, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { studio } from "@/data/studio";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-pinyon", display: "swap" });
const jost = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-jost", display: "swap" });
// Only downloaded when Burmese text is on screen (unicode-range).
const myanmar = Noto_Serif_Myanmar({ subsets: ["myanmar"], weight: ["400", "600"], variable: "--font-noto-myanmar", display: "swap", preload: false });

/** Shared defaults; each page (/ and /my) sets its own title, description and language links. */
export const metadata: Metadata = {
  metadataBase: new URL(studio.url),
  openGraph: { siteName: studio.name, type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#fdf8f3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${pinyon.variable} ${jost.variable} ${myanmar.variable}`}>
      <body>{children}</body>
    </html>
  );
}

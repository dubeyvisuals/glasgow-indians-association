import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, Noto_Sans_Devanagari } from "next/font/google";
import { siteFacts } from "@/content/site-facts";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"] });
const devanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  // Downloaded only on pages that contain Devanagari text
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: `${siteFacts.name} | ${siteFacts.tagline.latin}`,
    template: `%s | ${siteFacts.name}`,
  },
  description:
    "A Scottish charity celebrating Indian culture and building community in Glasgow.",
  // Keeps the preview out of search engines while the content is being approved.
  robots: process.env.PREVIEW === "true" ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#0b1f4b" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${inter.variable} ${fraunces.variable} ${devanagari.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}

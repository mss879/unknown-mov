import type { Metadata } from "next";
import { Anton, Inter, IBM_Plex_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartProvider from "@/components/CartProvider";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Unknown Movement — Minimal Cycling & Endurance Wear",
    template: "%s — Unknown Movement",
  },
  description:
    "Unknown Movement is a minimal endurance wear house built around taste, craft, and movement. Premium cycling wear, women's cycling jerseys, and limited cycling drops. Cycling first. Endurance always.",
  keywords: [
    "minimal cycling jersey",
    "premium cycling wear",
    "performance cycling apparel",
    "cycling bib shorts",
    "women's cycling jersey",
    "women's cycling wear",
    "triathlon kit",
    "endurance wear",
    "running merch",
    "minimal endurance apparel",
    "cycling culture",
    "limited cycling drop",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${anton.variable} ${inter.variable} ${plexMono.variable} antialiased`}
      >
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}

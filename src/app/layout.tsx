import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import SmoothScroll from "@/components/animations/SmoothScroll";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://profitpanthers.com"),
  title: "PROFIT PANTHERS — Digital Growth Agency",
  description:
    "We combine performance marketing, social media and Shopify development to help businesses grow with purpose.",
  keywords: [
    "Profit Panthers",
    "Digital Growth Agency",
    "Performance Marketing",
    "Social Media Marketing",
    "Shopify Development",
  ],
  openGraph: {
    title: "PROFIT PANTHERS — Making Brands Move Forward",
    description:
      "We combine performance marketing, social media and Shopify development to help businesses grow with purpose.",
    url: "https://profitpanthers.com",
    siteName: "PROFIT PANTHERS",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="bg-brand-white font-sans font-normal text-brand-body antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

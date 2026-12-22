import type { Metadata, Viewport } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import SmoothScroll from "@/components/animations/SmoothScroll";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://profitpanthers.com"),
  title: "PROFIT PANTHERS — Digital Growth & Creative Agency",
  description:
    "From performance marketing to social media and Shopify experiences, Profit Panthers helps ambitious businesses build stronger brands and grow smarter.",
  keywords: [
    "Profit Panthers",
    "Digital Growth Agency",
    "Performance Marketing",
    "Social Media Marketing",
    "Shopify Development",
    "D2C Growth",
  ],
  openGraph: {
    title: "PROFIT PANTHERS — We Turn Ambition Into Profitable Growth",
    description:
      "Performance marketing, social media strategy, and high-converting Shopify experiences built for ambitious brands.",
    url: "https://profitpanthers.com",
    siteName: "PROFIT PANTHERS",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#071A2E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="bg-brand-navy text-brand-white antialiased selection:bg-brand-yellow selection:text-brand-black">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

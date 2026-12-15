import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Analytics } from "@/components/analytics/Analytics";
import { getAnalyticsTags } from "@/lib/analytics-config";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700", "800"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

const label = localFont({
  src: [
    {
      path: "../public/fonts/GeistMono-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-label",
});

export const metadata: Metadata = {
  title: {
    default: "It Reaches Guide - Stuck? Find the Exact Solution",
    template: "%s | It Reaches Guide",
  },
  description:
    "Stuck in It Reaches? Find the exact puzzle solution, achievement unlock condition, or collectible location. Every claim labeled by evidence level.",
  metadataBase: new URL("https://itreachesguide.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "It Reaches Guide",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "It Reaches Guide - Find the exact solution, every claim labeled by evidence level",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "It Reaches Guide - Find the exact solution, every claim labeled by evidence level",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" data-mode="dark">
      <head>
        <Analytics tags={getAnalyticsTags()} />
      </head>
      <body
        className={`${display.variable} ${body.variable} ${label.variable} font-body text-body-md antialiased bg-background text-foreground`}
      >
        <Header />
        <div className="pt-16 pb-16 md:pb-0">{children}</div>
        <Footer />
        <MobileBottomNav />
      </body>
    </html>
  );
}

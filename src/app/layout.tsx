import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "GrowthX | Performance Digital Marketing Agency",
    template: "%s | GrowthX"
  },
  description: "GrowthX is a data-driven digital marketing agency specializing in SEO, Performance Ads, and Strategic Branding for ambitious brands.",
  keywords: ["digital marketing", "SEO", "PPC", "branding", "growth agency", "performance marketing"],
  authors: [{ name: "GrowthX Team" }],
  creator: "GrowthX",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://growthx.com",
    siteName: "GrowthX",
    title: "Fluxor",
    description: "Engineering-level precision for digital growth. Scale your brand with data-driven strategies.",
    images: [{ url: "inmg3.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GrowthX",
    description: "Scale your brand with data-driven strategies.",
    images: ["inmg3.jpg"],
  },
  icons: {
    icon: "/inmg3.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

const isProduction = process.env.NEXT_PUBLIC_IS_PRODUCTION === "true";
const PUBLIC_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  title: {
    default: "Live Weather Dashboard",
    template: "%s | Live Weather",
  },
  description: "Real-time weather dashboard with 7-day forecasts, hourly predictions, interactive charts, and global city search. Built with Next.js.",
  keywords: ["weather", "forecast", "dashboard", "Next.js", "interactive weather", "weather app", "real-time weather", "hourly forecast", "7-day forecast"],
  authors: [{ name: "Live Weather Dashboard" }],
  creator: "Live Weather Dashboard",
  metadataBase: new URL(PUBLIC_SITE_URL),
  openGraph: {
    title: "Live Weather Dashboard",
    description: "Real-time weather dashboard with 7-day forecasts, hourly predictions, interactive charts, and global city search.",
    type: "website",
    locale: "en_US",
    siteName: "Live Weather Dashboard",
    url: PUBLIC_SITE_URL,
    images: [
      {
        url: `${PUBLIC_SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Live Weather Dashboard Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Live Weather Dashboard",
    description: "Real-time weather dashboard with 7-day forecasts, hourly predictions, and interactive charts.",
  },
  robots: {
    index: isProduction,
    follow: isProduction,
    googleBot: {
      index: isProduction,
      follow: isProduction,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
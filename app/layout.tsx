import type React from "react";
import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { PublicLayout } from "@/components/public-layout";
import { Suspense } from "react";
import { initializeOnStartup } from "@/lib/startup";

// Public-site typography is Times New Roman (system font on Windows,
// macOS and iOS). Tinos (Apache 2.0) is metric-compatible with Times New
// Roman and is self-hosted only as a fallback for devices that lack it,
// e.g. Android and Linux. It is not preloaded, so browsers that have
// Times New Roman never download it.
const timesFallback = localFont({
  src: [
    { path: "./fonts/Tinos-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Tinos-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/Tinos-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-times-fallback",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

// Initialize the application on startup
initializeOnStartup().catch((err) => console.error("Startup failed:", err));

export const metadata: Metadata = {
  title: "ADTS Rwanda - Transforming Lives, Empowering Communities",
  description:
    "ADTS Rwanda works for social transformation, sustainable and equitable development through community-driven education, training and grassroots programs.",
  generator: "v0.app",
  icons: {
    icon: "/images/ADTS LOGO.jpg",
    shortcut: "/favicon.ico",
    apple: "/images/ADTS LOGO.jpg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1c30",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${timesFallback.variable}`}
      >
        <Suspense fallback={<div>Loading...</div>}>
          <PublicLayout>{children}</PublicLayout>
          <Analytics />
        </Suspense>
      </body>
    </html>
  );
}

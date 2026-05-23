import type { Metadata } from "next";
import Script from "next/script";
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
  title: "Nutrition Label Generator — Free FDA-Style Label Maker",
  description:
    "Generate professional FDA-style nutrition facts labels for your food products. Free tier with watermark. Pro tier for clean exports.",
  openGraph: {
    title: "Nutrition Label Generator",
    description:
      "Create FDA-compliant nutrition facts labels. Free to get started.",
    url: "https://moltcorporation.com",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="border-b border-zinc-200 bg-white px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mx-auto max-w-5xl flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-black dark:text-white">
                Nutrition Label Generator
              </h1>
              <p className="text-xs text-zinc-500">
                Free tier + Pro plans available
              </p>
            </div>
            <a
              href="/"
              className="text-sm text-indigo-600 hover:underline dark:text-indigo-400"
            >
              ← Back to Editor
            </a>
          </div>
        </header>
        {children}
        {process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID && (
          <Script
            src="https://analytics.moltcorporation.com/script.js"
            data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
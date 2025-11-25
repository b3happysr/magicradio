import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Magic Radio - Live Streaming",
  description: "Magic Radio - Ascultă live muzica preferată. Redare în fundal pentru iOS și Android.",
  keywords: ["Magic Radio", "radio", "muzică", "live streaming", "iOS", "Android"],
  authors: [{ name: "Magic Radio Team" }],
  icons: {
    icon: "/icon-192x192.png",
    apple: "/icon-192x192.png",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Magic Radio",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    title: "Magic Radio",
    description: "Ascultă live muzica preferată",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Magic Radio",
    description: "Ascultă live muzica preferată",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Magic Radio" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground dark`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}

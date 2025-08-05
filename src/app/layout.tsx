import type { Metadata, Viewport } from "next";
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
  metadataBase: new URL('https://eventpix.ai'),
  title: "Event Pix AI - AI-Powered Event Photography Platform | Coming Soon",
  description: "Revolutionary AI-powered photo hosting platform for event photographers. Host full-resolution images, enable face recognition search, OCR bib number detection, and monetize your photography. Perfect for marathons, parties, conferences, and corporate events.",
  keywords: "event photography, AI photo recognition, face recognition, OCR bib numbers, photo hosting, event photographers, marathon photography, photo monetization, password protected galleries",
  authors: [{ name: "Event Pix AI" }],
  creator: "Event Pix AI",
  publisher: "Event Pix AI",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://eventpix.ai",
    siteName: "Event Pix AI",
    title: "Event Pix AI - AI-Powered Event Photography Platform",
    description: "Revolutionary AI-powered photo hosting platform for event photographers. Host full-resolution images, enable face recognition search, and monetize your photography.",
    images: [
      {
        url: "/images/asdrubal-luna-_i-nSeDMJYk-unsplash.jpg",
        width: 1200,
        height: 630,
        alt: "Event Pix AI - AI-Powered Event Photography Platform",
        type: "image/jpeg",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@eventpixai",
    creator: "@eventpixai",
    title: "Event Pix AI - AI-Powered Event Photography Platform",
    description: "Revolutionary AI-powered photo hosting platform for event photographers. Host full-resolution images, enable face recognition search, and monetize your photography.",
    images: ["/images/asdrubal-luna-_i-nSeDMJYk-unsplash.jpg"],
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
  },
  alternates: {
    canonical: "https://eventpix.ai",
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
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
        {children}
      </body>
    </html>
  );
}

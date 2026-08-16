import type { Metadata, Viewport } from "next";
import { Inter, Caveat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const siteUrl = "https://mukeshrawat.design";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mukesh Rawat | Advertisement & Social Media Designer",
  description:
    "Professional advertisement, social media, product ad and e-commerce creative designer helping brands create attention-grabbing visual content.",
  keywords: [
    "Mukesh Rawat",
    "Advertisement Designer",
    "Social Media Designer",
    "Product Ad Designer",
    "E-commerce Creative Designer",
    "Promotional Design",
    "Graphic Designer",
    "Bhopal",
  ],
  authors: [{ name: "Mukesh Rawat" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Mukesh Rawat | Advertisement & Social Media Designer",
    description:
      "Professional advertisement, social media, product ad and e-commerce creative designer helping brands create attention-grabbing visual content.",
    siteName: "Mukesh Rawat Portfolio",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mukesh Rawat | Advertisement & Social Media Designer",
    description:
      "Professional advertisement, social media, product ad and e-commerce creative designer helping brands create attention-grabbing visual content.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${caveat.variable}`}>
      <body className="relative antialiased">
        {/* Subtle global decorative background */}
        <div className="pointer-events-none fixed inset-0 -z-10 bg-grid opacity-60" />
        <div className="pointer-events-none fixed inset-0 -z-10 bg-radial" />
        {children}
      </body>
    </html>
  );
}

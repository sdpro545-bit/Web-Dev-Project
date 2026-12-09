import type { Metadata, Viewport } from "next";
import { Inter_Tight, Inter, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { siteData } from "@/data/site";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F6F4F1",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Home | MIP Engineering Limited",
    template: "%s | MIP Engineering Limited",
  },
  description:
    "MIP Engineering Limited provides drilling, well construction, wireline, slickline, gyro surveys, coiled tubing and pressure pumping in Nigeria.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_DOMAIN || "https://mipengineering.vercel.app"),
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/brand/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "MIP Engineering Limited",
    description:
      "Practical engineering and dependable field teams for oil and gas operators across Nigeria.",
    url: "/",
    siteName: "MIP Engineering Limited",
    images: [
      {
        url: "/images/og_image.png",
        width: 1200,
        height: 630,
        alt: "MIP Engineering Limited brand emblem on warm cream background",
      },
    ],
    locale: "en_NG",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteData.companyName,
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 7 Noble Drive, Ada George",
      addressLocality: "Port Harcourt",
      addressRegion: "Rivers State",
      addressCountry: "NG",
    },
  };

  return (
    <html lang="en" className={`${interTight.variable} ${inter.variable} ${barlow.variable}`}>
      <body className="antialiased selection:bg-[#E5232A] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#E5232A] focus:text-white focus:text-xs focus:font-semibold"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}

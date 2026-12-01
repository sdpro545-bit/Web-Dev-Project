import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE } from "@/data/site";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tedwal.example.com"),
  title: {
    default: `Home | ${SITE.displayName}`,
    template: `%s | ${SITE.displayName}`,
  },
  description:
    "Tedwal Global Resources Ltd supports Nigerian oil and gas operators with dependable field services, practical engineering and safety first crews.",
  icons: {
    icon: "/brand/tedwal_logo.svg",
    shortcut: "/brand/tedwal_logo.svg",
    apple: "/brand/tedwal_logo.svg",
  },
  openGraph: {
    title: `Home | ${SITE.displayName}`,
    description:
      "Dependable oil and gas field services, practical engineering and safety first crews supporting operators across Nigeria.",
    type: "website",
    images: ["/images/hero_bg.jpg"],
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
    name: SITE.legalName,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Pinnock Estate, Lekki",
      addressLocality: "Lagos",
      addressCountry: "NG",
    },
  };

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-mist text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

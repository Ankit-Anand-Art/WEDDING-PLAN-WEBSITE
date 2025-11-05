// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import localFont from "next/font/local";
import WeddingSchema from "@/components/WeddingSchema";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorantGaramond = localFont({
  src: "../../public/fonts/CormorantGaramond-VariableFont_wght.ttf",
  variable: "--font-cormorant-garamond",
});

export const metadata: Metadata = {
  title:
    "PerfectEvent & Weddings | Best Wedding Planners in Raipur | Chhattisgarh",
  description:
    "Raipur's top-rated wedding planning agency specializing in luxury Indian weddings. Full-service event management for stress-free celebrations. Get free consultation today!",
  keywords: [
    "best wedding planner in Raipur",
    "luxury wedding planners Chhattisgarh",
    "affordable wedding organizers Raipur",
    "corporate event management Raipur",
    "destination wedding planners India",
    "Raipur wedding decorators",
    "Chhattisgarh wedding coordinators",
    "pre-wedding shoot locations Raipur",
    "wedding venue booking Raipur",
    "bridal makeup artists Raipur",
    "wedding catering services Raipur",
  ].join(", "),
  authors: [
    {
      name: "PerfectEvent & Weddings",
    },
  ],
  creator: "PerfectEvent & Weddings",
  publisher: "PerfectEvent & Weddings",
  robots: "index, follow",
  alternates: {
  },
  openGraph: {
    title: "PerfectEvent & Weddings | Luxury Wedding Planner in Raipur",
    description:
      "Raipur's premier wedding planning agency creating unforgettable celebrations with complete event management services.",
    siteName: "PerfectEvent & Weddings",
    images: [
      {
        url: "/images/og-image-wedding.jpg",
        width: 1200,
        height: 630,
        alt: "Luxury wedding by PerfectEvent & Weddings in Raipur",
      },
    ],
    locale: "en_IN",
    type: "website",
    emails: ["anandankit365@gmail.com"],
    phoneNumbers: ["+91 7489987282"]
  },
  twitter: {
    card: "summary_large_image",
    title: "PerfectEvent & Weddings | Raipur's Wedding Experts",
    description:
      "Creating magical weddings in Raipur with complete planning and coordination services.",
    images: ["/images/og-image-wedding.jpg"],
    creator: "@PerfectEventRaipur",
  },
};

const cormorant = localFont({
  src: "../../public/fonts/Cormorant-VariableFont_wght.ttf",
  variable: "--font-cormorant",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVariables = `${geistSans.variable} ${geistMono.variable} ${cormorant.variable} ${cormorantGaramond.variable}`;
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          rel="preload"
          href="/images/hero-banner.webp"
          as="image"
          imageSrcSet="
            /images/og-image-wedding.webp 400w,
            /images/og-image-wedding.webp 800w,
            /images/og-image-wedding.webp 1200w
          "
          imageSizes="100vw"
        />
        <meta name="geo.region" content="IN-MH" />
        <meta name="geo.placename" content="Nagpur" />
        <meta name="geo.position" content="21.149813;79.082056" />
        <meta name="ICBM" content="21.149813, 79.0808205682" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="apple-touch-icon.png"></link>
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={`${fontVariables} antialiased`}>
        <WeddingSchema />
        <LenisProvider>{children}</LenisProvider>
        <Analytics />
      </body>
    </html>
  );
}
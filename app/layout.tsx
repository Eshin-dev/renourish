import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://eshin-dev.github.io";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const defaultSubpath = process.env.NODE_ENV === "production" ? "/renourish" : "";
const publicBasePath = basePath || defaultSubpath;
const defaultTitle = "Renourish | Naturopathic Nutrition in Longridge, Preston";
const defaultDescription =
  "Naturopathic nutrition consultations, personalised treatment plans and gentle rituals designed by Rachel Dinsdale in Longridge, Preston.";
const ogImage = `${siteUrl}${publicBasePath}/renourish_logo_tpBgrnd.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Renourish",
  },
  description: defaultDescription,
  keywords: [
    "naturopathic nutrition",
    "Longridge nutritionist",
    "Preston naturopath",
    "personalised nutrition plans",
    "holistic wellness UK",
  ],
  alternates: {
    canonical: publicBasePath || "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: defaultTitle,
    description: defaultDescription,
    siteName: "Renourish",
    locale: "en_GB",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Renourish naturopathic nutrition consultations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [ogImage],
  },
  authors: [{ name: "Rachel Dinsdale" }],
  creator: "Renourish",
  category: "Health",
  icons: {
    icon: `${basePath}/favicon.ico`,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: "Renourish",
  description: defaultDescription,
  url: siteUrl,
  image: ogImage,
  email: "mailto:renourishwithrachel@hotmail.com",
  areaServed: {
    "@type": "AdministrativeArea",
    name: "United Kingdom",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Longridge",
    addressLocality: "Preston",
    addressRegion: "Lancashire",
    addressCountry: "GB",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/renourishwithrachel?igsh=NzBiYW1lejVobmpk",
    "https://www.facebook.com/profile.php?id=61579145203001#",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Customer Service",
    email: "mailto:renourishwithrachel@hotmail.com",
    areaServed: "GB",
    availableLanguage: "en",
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
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-M43LBYY84Q"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-M43LBYY84Q');
          `}
        </Script>
        {children}
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import "./mobile.css";
import { business, demoImages } from "@/config/business";

export const metadata: Metadata = {
  title: "Kenoli Beauty Lounge | Hair, Skin & Makeup in Thrissur",
  description: "Discover personalised hair, skin and makeup experiences at Kenoli Beauty Lounge, Thrissur. Explore our beauty services and enquire about appointments through WhatsApp.",
  keywords: ["beauty salon Thrissur", "hair salon Thrissur", "bridal makeup Kerala", "Kenoli Beauty Lounge", "makeup artist Thrissur"],
  metadataBase: new URL("https://kenoli-beauty-lounge.example"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Kenoli Beauty Lounge | A new chapter in fashion begins",
    description: "Personalised hair, skin and makeup experiences in Thrissur, Kerala.",
    url: "https://kenoli-beauty-lounge.example/",
    siteName: business.name,
    images: [{ url: demoImages.hero, width: 1600, height: 900, alt: "Illustrative Kenoli Beauty Lounge editorial image" }],
    locale: "en_IN",
    type: "website"
  },
  robots: { index: false, follow: false },
  icons: { icon: "/favicon.svg" }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: business.name,
  description: metadata.description,
  telephone: business.phone,
  areaServed: "Thrissur, Kerala, India",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Thrissur",
    addressRegion: "Kerala",
    addressCountry: "IN"
  },
  sameAs: business.instagram ? [business.instagram] : []
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}

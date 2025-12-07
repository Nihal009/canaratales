import { Poppins, Cinzel, Montserrat } from "next/font/google";
import "./globals.css";

// Configure the font
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cinzel",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-montserrat",
});

export const metadata = {
  title: {
    default: "CanaraTales | #1 Malaysia Travel Specialists",
    template: "%s | CanaraTales"
  },
  description: "Experience the soul of Asia with CanaraTales. We specialize in custom Malaysia travel packages, including Kuala Lumpur, Langkawi, Genting Highlands, and Penang. Best rates and 24/7 support.",
  keywords: [
    "Malaysia Travel",
    "Kuala Lumpur Tours",
    "Langkawi Packages",
    "Genting Highlands",
    "Penang Tourism",
    "CanaraTales",
    "Malaysia Vacation",
    "Best Malaysia Travel Agency",
    "Singapore Malaysia Tour",
    "Budget Malaysia Trip",
    "Malaysia Honeymoon Packages",
    "Family Trip to Malaysia"
  ],
  authors: [{ name: "CanaraTales Team" }],
  creator: "CanaraTales",
  publisher: "CanaraTales",
  metadataBase: new URL("https://canaratales.com"), // Replace with actual domain when live
  openGraph: {
    title: "CanaraTales | #1 Malaysia Travel Specialists",
    description: "Experience the soul of Asia with CanaraTales. We specialize in custom Malaysia travel packages.",
    url: "https://canaratales.com",
    siteName: "CanaraTales",
    images: [
      {
        url: "/canaratales.png", // Ensure this image is high quality
        width: 1200,
        height: 630,
        alt: "CanaraTales - Discover Malaysia",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CanaraTales | #1 Malaysia Travel Specialists",
    description: "Experience the soul of Asia with CanaraTales. We specialize in custom Malaysia travel packages.",
    images: ["/canaratales.png"],
  },
  icons: {
    icon: "/favicon_canaratales.png",
  },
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
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "CanaraTales",
    "image": "https://canaratales.com/canaratales.png",
    "description": "Premium travel agency specializing in custom Malaysia travel packages, including Kuala Lumpur, Langkawi, and Genting Highlands.",
    "url": "https://canaratales.com",
    "telephone": "+916363852132",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Mangalore",
      "addressRegion": "Karnataka",
      "addressCountry": "IN"
    },
    "priceRange": "$$$",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    },
    "sameAs": [
      "https://facebook.com/canaratales",
      "https://twitter.com/canaratales",
      "https://instagram.com/canaratales"
    ]
  };

  return (
    <html lang="en">
      <body className={`${poppins.variable} ${cinzel.variable} ${montserrat.variable} font-sans bg-white dark:bg-[#121212] text-gray-800 dark:text-gray-200`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
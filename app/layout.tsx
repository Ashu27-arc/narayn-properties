import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MessageCircle } from "lucide-react";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Narayn Properties | Luxury Homes, Residential & Commercial Real Estate in Faridabad, Mathura & Vrindavan",
  description:
    "Discover curated luxury homes, villas, apartments, and prime commercial spaces across Faridabad, Mathura, and Vrindavan with Narayan Properties. Trusted RERA-registered real estate advisory.",
  keywords: [
    "Narayn Properties",
    "luxury real estate Faridabad",
    "homes for sale in Mathura",
    "properties in Vrindavan",
    "Faridabad Mathura Vrindavan villas",
    "commercial real estate India",
    "RERA registered property advisor",
  ],
  openGraph: {
    title: "Narayn Properties | Find Your Dream Property in Faridabad, Mathura & Vrindavan",
    description:
      "Exceptional residential and commercial properties thoughtfully matched to the way you want to live.",
    type: "website",
    locale: "en_IN",
    siteName: "Narayn Properties",
  },
  icons: { icon: "/narayan-properties-logo.webp" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="bg-white text-[#17233f] antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <a
          href="https://wa.me/917015267774"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed right-6 bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={24} />
        </a>
      </body>
    </html>
  );
}

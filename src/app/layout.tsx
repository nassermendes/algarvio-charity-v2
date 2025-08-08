import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Algarvio Charity - Making a Difference",
  description: "Supporting charitable causes in the Algarve region. Your donations make a real difference in people's lives.",
  keywords: ["charity", "Algarve", "donation", "nonprofit", "community support"],
  authors: [{ name: "Algarvio Charity" }],
  creator: "Algarvio Charity",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://www.algarviocharity.org",
    title: "Algarvio Charity - Making a Difference",
    description: "Supporting charitable causes in the Algarve region",
    siteName: "Algarvio Charity",
  },
  twitter: {
    card: "summary_large_image",
    title: "Algarvio Charity",
    description: "Making a difference in the Algarve",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <div className="min-h-screen bg-background">
          <Navigation />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Inter_Tight } from "next/font/google";



export const metadata: Metadata = {
  title: 'Professional Flooring Experts | FloorPro USA | 844-508-4100',
  description: 'Top-rated flooring installation services across the USA. High-quality hardwood, tile, and carpet. Call 844-508-4100 for your free estimate today.',
  keywords: ["flooring services, flooring installation, professional floor installers, USA flooring company, free estimate flooring"],
  openGraph: {
    "title": "FloorPro USA - Premium Flooring Services",
    "description": "Reliable, high-quality flooring installation for homes and businesses.",
    "siteName": "FloorPro USA",
    "type": "website"
  },
};

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${interTight.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}

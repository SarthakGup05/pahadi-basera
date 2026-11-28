import type { Metadata } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import ClickMicroInteraction from "@/components/ui/ClickMicroInteraction";
import SmoothScroll from "@/components/ui/SmoothScroll";
import UtilityRail from "@/components/ui/UtilityRail";
import { Toaster } from "@/components/ui/sonner";


const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Pahadi Basera | Bespoke Himalayan Retreats & Homestays",
  description: "Discover curated handpicked luxury mountain cottages, villas, and homestays in Uttarakhand's hidden gems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col loader-active" suppressHydrationWarning>
        <Loader />
        <SmoothScroll />
        <CustomCursor />
        <ClickMicroInteraction />
        <UtilityRail />
        <Toaster position="top-right" richColors />
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Instrument_Sans, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PartnersSection } from "@/components/sections/home/PartnersSection";
import { CtaSection } from "@/components/sections/home/CtaSection";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Namahosting – Layanan Web Hosting Murah dan Terpercaya",
  description:
    "Layanan web hosting murah dan terpercaya di Bandung. Terdiri dari layanan Domain, Hosting, Email Hosting, VPS, Colocation, Website Builder dan Web Development.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${instrumentSans.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#F5F8FD] text-[#1E3452]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <PartnersSection />
        <CtaSection />
        <Footer />
      </body>
    </html>
  );
}

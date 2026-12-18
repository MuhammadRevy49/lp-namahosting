import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PartnersSection } from "@/components/sections/home/PartnersSection";
import { CtaSection } from "@/components/sections/home/CtaSection";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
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
      className={`${dmSans.variable} h-full antialiased`}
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

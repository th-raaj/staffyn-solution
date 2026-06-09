import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Staffyn Solution | IT Recruitment & Staffing Services",
  description: "Staffyn Solution delivers expert IT recruitment and staffing services, helping businesses hire top technology professionals efficiently.",
  keywords: [
    "IT Recruitment",
    "Technology Staffing",
    "IT Hiring Services",
    "Contract Staffing",
    "Permanent Hiring",
    "Software Developer Recruitment"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} font-sans antialiased bg-white text-slate-900 min-h-screen flex flex-col justify-between`}
      >
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

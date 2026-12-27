import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sergio Cáceres | Portfolio",
    template: "%s | Sergio Cáceres",
  },
  description: "Portfolio de Sergio Cáceres, desarrollador web junior especializado en React, Next.js y TypeScript.",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: site.url,
    siteName: "Sergio Cáceres | Portfolio",
    title: "Sergio Cáceres | Portfolio",
    description: "Proyectos y experiencia de Sergio Cáceres, desarrollador web junior.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sergio Cáceres | Portfolio",
    description: "Proyectos y experiencia de Sergio Cáceres, desarrollador web junior.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-black font-sans text-white antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1 py-10">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

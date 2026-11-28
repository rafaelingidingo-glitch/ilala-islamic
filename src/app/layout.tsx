import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { schoolConfig } from "@/config/school-config";
import { AosInit } from "@/components/school/aos-init";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${schoolConfig.identity.name} — ${schoolConfig.identity.motto}`,
  description: schoolConfig.identity.description,
  keywords: [
    schoolConfig.identity.name,
    schoolConfig.identity.shortName,
    "secondary school Tanzania",
    "Bagamoyo secondary school",
    "admissions",
    "O-Level",
    "A-Level",
    "co-educational boarding school Tanzania",
  ],
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
  openGraph: {
    title: schoolConfig.identity.name,
    description: schoolConfig.identity.tagline,
    siteName: schoolConfig.identity.name,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <AosInit />
        {children}
        <Toaster />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PolicyCraft — Free AI Privacy Policy Generator",
  description:
    "Generate a professional, legally compliant privacy policy for your website or app in minutes. Free. GDPR, CCPA, and APPI ready.",
  keywords: [
    "privacy policy generator",
    "free privacy policy",
    "GDPR privacy policy",
    "CCPA privacy policy",
    "terms of service generator",
    "cookie policy generator",
  ],
  openGraph: {
    title: "PolicyCraft — Free AI Privacy Policy Generator",
    description:
      "Generate a professional privacy policy in minutes. Free, GDPR & CCPA compliant.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "PolicyCraft — Free AI Privacy Policy Generator",
    description:
      "Generate a professional privacy policy in minutes. Free, GDPR & CCPA compliant.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://policycraft.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-gray-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}

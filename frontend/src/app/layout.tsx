import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollManager } from "@/components/layout/ScrollManager";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sammie Knoppert | Product Owner & Data Scientist",
    template: `%s | ${SITE_NAME}`,
  },
  // PR previews are public copies of the site; keep them out of search results.
  robots:
    process.env.NEXT_PUBLIC_NOINDEX === "true"
      ? { index: false, follow: false }
      : { index: true, follow: true, "max-image-preview": "large" },
  description:
    "Sammie Knoppert is a Product Owner and Data Scientist specializing in asset management automation, AI/ML solutions, and data-driven product development. Experience with Python, Databricks, Azure, and LLMs.",
  keywords: [
    "Product Owner",
    "Data Scientist",
    "Python",
    "AI",
    "Machine Learning",
    "Databricks",
    "Azure",
  ],
  authors: [{ name: "Sammie Knoppert" }],
  openGraph: {
    title: "Sammie Knoppert | Product Owner & Data Scientist",
    description:
      "Product Owner and Data Scientist specializing in asset management automation and AI/ML solutions.",
    url: "/",
    siteName: SITE_NAME,
    images: [OG_IMAGE],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sammie Knoppert | Product Owner & Data Scientist",
    description:
      "Product Owner and Data Scientist specializing in asset management automation and AI/ML solutions.",
    images: [OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Subtle background gradient overlay */}
        <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-transparent via-primary/[0.02] to-chart-2/[0.03]" />
        <ScrollManager />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

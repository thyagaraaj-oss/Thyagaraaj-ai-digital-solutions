import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://thyagaraaj.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Thyagaraaj | AI & Digital Solutions — AI Engineer & Full-Stack Developer",
  description:
    "Building intelligent digital experiences for businesses worldwide. Professional websites, AI agents, AWS cloud infrastructure, CRM automation, cybersecurity, and data analytics by Thyagaraaj D.S.",
  keywords: [
    "AI Engineer Portfolio",
    "AI Agent Development Services",
    "Website Development USA",
    "Full-Stack Developer",
    "AI Automation Services",
    "AWS Cloud Solutions",
    "CRM Automation",
    "Cybersecurity Services",
    "Data Analytics Solutions",
    "Thyagaraaj D.S.",
  ],
  authors: [{ name: "Thyagaraaj D.S." }],
  creator: "Thyagaraaj | AI & Digital Solutions",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Thyagaraaj | AI & Digital Solutions",
    title: "Thyagaraaj | AI & Digital Solutions",
    description:
      "Transform your business with AI, automation, full-stack websites, cloud infrastructure, cybersecurity, and data analytics — serving clients worldwide.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thyagaraaj | AI & Digital Solutions",
    description:
      "AI Engineer, Full-Stack Developer & AI Agent Specialist building intelligent digital solutions for businesses worldwide.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#071426",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#071426] font-sans text-white antialiased">
        {children}
      </body>
    </html>
  );
}

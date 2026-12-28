import type { Metadata, Viewport } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { INSTITUTE } from "@/data/institute";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${INSTITUTE.name} | Paramedical Courses in Bhubaneswar`,
    template: `%s | ${INSTITUTE.shortName} Bhubaneswar`,
  },
  description:
    "1-year career-focused paramedical training in Medical Laboratory Technology (MLT), Physiotherapy, and Nursing (GDA) at Baramunda, Bhubaneswar, Odisha. Run by Odisha Teacher's Education and Training Trust. Total fee ₹25,000 (₹5,000 admission + ₹20,000 course fee).",
  keywords: [
    "Institute of Paramedical Science Bhubaneswar",
    "paramedical courses Bhubaneswar",
    "MLT course Bhubaneswar",
    "Medical Laboratory Technology Odisha",
    "Physiotherapy course Bhubaneswar",
    "Nursing GDA course Odisha",
    "General Duty Assistant training Bhubaneswar",
    "Baramunda paramedical institute",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: INSTITUTE.name,
    title: `${INSTITUTE.name} — Bhubaneswar, Odisha`,
    description:
      "Three 1-year foundational healthcare programmes: Medical Laboratory Technology, Physiotherapy & Nursing (GDA). Total fee ₹25,000 (₹5,000 admission + ₹20,000 course).",
  },
  twitter: {
    card: "summary_large_image",
    title: `${INSTITUTE.name} | Bhubaneswar`,
    description:
      "Foundational 1-year healthcare training in MLT, Physiotherapy & Nursing (GDA). Baramunda, Bhubaneswar.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a2447",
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
      className={`${newsreader.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col pb-16 md:pb-0">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-parchment"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}

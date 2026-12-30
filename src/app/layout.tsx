import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Sora, Fraunces } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingWidgets } from "@/components/layout/floating-widgets";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["italic"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  verification: {
    google: "zrbBxNRNuTGMrOLMzFI_bU0BytoIBkyBEamrH28NtFw",
  },
  other: {
    "google-adsense-account": "ca-pub-9742734809647193",
  },
  keywords: [
    "medical laboratory",
    "medical laboratory Makurdi",
    "diagnostic laboratory Makurdi",
    "blood tests Makurdi",
    "laboratory tests Benue State",
    "home sample collection Makurdi",
    "health screening packages Makurdi",
    "DexMedix Diagnostics",
  ],
  icons: {
    icon: [{ url: "/dexmedix-logo1.png", type: "image/png", sizes: "192x192" }],
    apple: [{ url: "/dexmedix-logo1.png", type: "image/png", sizes: "192x192" }],
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [
      {
        url: "/images/dexmedix-founder-john-ugwu-benjamin.png",
        width: 768,
        height: 768,
        alt: "John Ugwu Benjamin, Founder, CEO and Medical Director of DexMedix Diagnostics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ["/images/dexmedix-founder-john-ugwu-benjamin.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${fraunces.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9742734809647193"
          strategy="beforeInteractive"
          async
          crossOrigin="anonymous"
        />
        <Script
          src="https://d3u598arehftfk.cloudfront.net/prebid_hb_40927_46290.js"
          strategy="beforeInteractive"
          async
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-crimson-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWidgets />
      </body>
    </html>
  );
}

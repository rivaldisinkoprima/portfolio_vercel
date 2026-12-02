import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import { Instagram, Linkedin, Mail } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import SmoothScroll from "@/components/ui/SmoothScroll";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Chat } from "@/components/Chat";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.valporto.my.id"),
  alternates: {
    canonical: "https://www.valporto.my.id",
    languages: {
      en: "https://www.valporto.my.id",
      id: "https://www.valporto.my.id",
    },
  },
  title: {
    default: "Rivaldi Eka Putra | Polyglot Engineer - AI, IoT, Web & Mobile",
    template: "%s | Rivaldi Eka Putra",
  },
  description:
    "Portfolio Rivaldi Eka Putra - Polyglot Engineer specializing AI, IoT, Web, and Mobile Development. Lihat proyek, skills, pengalaman, dan kontak profesional.",
  keywords: [
    "Rivaldi Eka Putra",
    "portfolio",
    "polyglot engineer",
    "AI developer",
    "IoT developer",
    "web developer",
    "mobile developer",
    "software engineer",
    "polyglot engineer",
    "Jakarta",
    "Indonesia",
  ],
  authors: [{ name: "Rivaldi Eka Putra" }],
  creator: "Rivaldi Eka Putra",
  publisher: "Rivaldi Eka Putra",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "id_ID",
    url: "https://www.valporto.my.id",
    siteName: "Rivaldi Eka Putra Portfolio",
    title: "Rivaldi Eka Putra | Polyglot Engineer - AI, IoT, Web & Mobile Developer",
    description:
      "Portfolio Rivaldi Eka Putra - Polyglot Engineer spesialis AI, IoT, Web, dan Mobile Development.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Rivaldi Eka Putra - Polyglot Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rivaldi Eka Putra | Polyglot Engineer",
    description:
      "Polyglot Engineer - AI, IoT, Web & Mobile Development | Surabaya, Indonesia",
    images: ["/og-image.svg"],
    creator: "@rivaldiekaptr",
    site: "@rivaldiekaptr",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google7937478b8e105b70",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#22d3ee" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <link rel="apple-touch-icon" href="/icon.svg" />
        <script
          id="structured-data"
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Rivaldi Eka Putra",
              url: "https://www.valporto.my.id",
              image: "https://www.valporto.my.id/og-image.svg",
              jobTitle: "Polyglot Engineer",
              description:
                "Polyglot Engineer specializing in AI, IoT, Web, and Mobile Development based in Tangerang, Indonesia",
              email: "rivaldiekaputr@gmail.com",
              telephone: "+6289516181056",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Tangerang",
                addressCountry: "ID",
              },
              sameAs: [
                "https://instagram.com/rivaldiekaptr",
                "https://www.linkedin.com/in/rivaldiekaputr/",
                "https://wa.me/6289516181056",
              ],
              worksFor: {
                "@type": "Organization",
                name: "PT Pharos Indonesia",
              },
              knowsAbout: [
                "AI",
                "Machine Learning",
                "IoT",
                "Web Development",
                "Polyglot Engineer",
                "Next.js",
                "Python",
                "ESP32",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-md">Lewati ke konten utama</a>
        <ThemeProvider>
          <SmoothScroll />
          <Navbar />
          <main id="main-content" className="pt-16">{children}</main>
          <footer className="border-t border-border">
            <div className="max-w-[1440px] mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <nav
                aria-label="Footer"
                className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 order-1 md:order-2"
              >
                {[
                  { href: "/", label: "Home" },
                  { href: "/about", label: "About" },
                  { href: "/projects", label: "Projects" },
                  { href: "/resume", label: "Resume" },
                  { href: "/contact", label: "Contact" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="flex items-center gap-2 order-2 md:order-3">
                <a
                  href="https://instagram.com/rivaldiekaptr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/rivaldiekaputr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="mailto:rivaldiekaputr@gmail.com"
                  aria-label="Email"
                  className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
              <p className="text-sm text-muted-foreground text-center md:text-left order-3 md:order-1">
                © 2026 Rivaldi Eka Putra. All rights reserved.
              </p>
            </div>
          </footer>
          <Chat />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

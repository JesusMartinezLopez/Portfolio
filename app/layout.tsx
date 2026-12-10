import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { portfolio } from "@/data/portfolio";
import { canonical, siteTitle, siteUrl } from "@/lib/seo";
import "./globals.css";

const socialImage = canonical("/opengraph-image");

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: siteTitle, template: `%s | ${portfolio.name}` },
  description: portfolio.seoDescription,
  applicationName: siteTitle,
  openGraph: {
    type: "website", locale: "es_ES", title: siteTitle, description: portfolio.seoDescription,
    siteName: portfolio.name, url: canonical("/"),
    images: socialImage ? [{ url: socialImage, width: 1200, height: 630, alt: siteTitle }] : undefined,
  },
  twitter: {
    card: "summary_large_image", title: siteTitle, description: portfolio.seoDescription,
    images: socialImage ? [socialImage] : undefined,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

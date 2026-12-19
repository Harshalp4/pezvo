import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./pezvo.css";
import "./brand.css";
import "./refresh.css";
import "./footer-contact.css";
import "./laundry-process.css";
import "./app-showcase.css";
import JsonLd from "@/components/seo/JsonLd";
import { businessSchema } from "@/lib/seo";
import CallbackProvider from "@/components/CallbackProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileBar from "@/components/layout/MobileBar";
import { site, INDEXABLE_SITE } from "@/lib/site";
import { getBrandLogoUrl } from "@/lib/api";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Laundry & Dry Cleaning in Dombivli East | PEZVO", template: "%s | PEZVO" },
  description: site.description, applicationName: "PEZVO",
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
  icons: { icon: "/brand/pezvo-icon-droplet.webp", apple: "/brand/pezvo-icon-droplet.png" },
  openGraph: { type: "website", locale: "en_IN", siteName: "PEZVO", title: "PEZVO — Freshness, Delivered.", description: site.description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "PEZVO Premium Laundry & Dry Cleaning" }] },
  twitter: { card: "summary_large_image", title: "PEZVO — Freshness, Delivered.", images: ["/opengraph-image"] },
  robots: { index: INDEXABLE_SITE, follow: true },
};
export const viewport: Viewport = { themeColor: "#044F60", width: "device-width", initialScale: 1 };
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const logoUrl = await getBrandLogoUrl();
  return <html lang="en-IN"><body>
    <JsonLd data={businessSchema()} />
    <a className="skip-link" href="#main">Skip to content</a>
    <CallbackProvider><Header logoUrl={logoUrl} /><main id="main">{children}</main><Footer logoUrl={logoUrl} /><MobileBar /></CallbackProvider>
  </body></html>;
}

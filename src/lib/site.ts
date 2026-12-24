import { canonicalOrigin, httpsUrl, isIndexableDeployment } from "./seo-config";
const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL || "https://pezvo.in";
export const INDEXABLE_SITE = isIndexableDeployment(configuredOrigin, process.env.VERCEL_ENV, process.env.NODE_ENV);
/** PEZVO presentation configuration. Public brand, contact and canonical-domain settings. */
export const site = {
  name: "PEZVO", legalName: "PEZVO", promise: "Confidence in Every Fold.",
  tagline: "Premium Laundry & Dry Cleaning",
  description: "Thoughtful laundry, specialist dry cleaning and precision finishing for the clothes you love. Discover PEZVO garment care and doorstep pickup in Dombivli East.",
  url: canonicalOrigin(configuredOrigin) || "https://pezvo.in",
  phone: "+919185057060", phoneDisplay: "+91 91850 57060",
  whatsapp: "919185057060",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  address: { line1: "F1-27, R Galleria", line2: "Runwal Gardens", locality: "Dombivli East", city: "Dombivli", pincode: "421204", get full() { return `${this.line1}, ${this.line2}, ${this.locality} ${this.pincode}`; } },
  hours: { open: "09:00", close: "21:00", display: "9am–9pm, every day" },
  callbackMinutes: 15, turnaroundHours: 48, city: "Dombivli East", state: "Maharashtra", country: "IN",
  social: {
    instagram: httpsUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    facebook: httpsUrl(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    linkedin: httpsUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    x: httpsUrl(process.env.NEXT_PUBLIC_X_URL),
    youtube: httpsUrl(process.env.NEXT_PUBLIC_YOUTUBE_URL),
  },
  playStore: httpsUrl(process.env.NEXT_PUBLIC_PLAY_STORE_URL) || "https://play.google.com/store/apps/details?id=com.pezvo.customer",
  appStore: httpsUrl(process.env.NEXT_PUBLIC_APP_STORE_URL) || "https://apps.apple.com/in/app/pezvo-laundry-dry-cleaning/id6845356802",
} as const;
/** Customer web app, where bookings are placed. */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.pezvo.in";
export const whatsappLink = (message: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
export const NAV_LINKS = [{ href: "/services", label: "Our services" }, { href: "/how-it-works", label: "How it works" }, { href: "/pricing", label: "Pricing" }, { href: "/offers", label: "Offers" }, { href: "/about", label: "Our story" }, { href: "/contact", label: "Contact" }] as const;

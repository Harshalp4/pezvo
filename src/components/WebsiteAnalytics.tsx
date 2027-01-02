"use client";

import { attributedBookingUrl, bookingCampaign, bookingLabels, attributedAppleUrl, attributedPlayUrl, readCampaign } from "@/lib/attribution";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// Public web stream ID. AnalyticsChoice mounts this only on the live site after opt-in.
export const measurementId = "G-1V8QJFXXRG";
const enabled = !!measurementId && /^G-[A-Z0-9]+$/.test(measurementId);

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackWebsiteEvent(name: "generate_lead" | "contact_click" | "app_store_click", params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  if (name === "generate_lead") window.fbq?.("track", "Lead", { content_name: params.service });
  if (!enabled || Reflect.get(window, "ga-disable-" + measurementId)) return;
  window.gtag?.("event", name, name === "generate_lead" ? {} : params);
}

export default function WebsiteAnalytics() {
  const pathname = usePathname();
  const [tagReady, setTagReady] = useState(false);
  const lastPage = useRef<string | null>(null);
  useEffect(() => {
    // Decorate rendered links too, so open-in-new-tab retains the campaign.
    const originals = new Map<HTMLAnchorElement, string>();
    const decorate = () => {
      const campaign = bookingCampaign(readCampaign());
      document.querySelectorAll<HTMLAnchorElement>('a[href^="https://app.pezvo.in"]').forEach(link => {
        const next = attributedBookingUrl(originals.get(link) || link.href, campaign);
        if (next !== link.href) { if (!originals.has(link)) originals.set(link, link.href); link.href = next; }
      });
      document.querySelectorAll<HTMLAnchorElement>('a[href^="https://play.google.com/"]').forEach(link => {
        const next = attributedPlayUrl(link.href, campaign);
        if (next !== link.href) { if (!originals.has(link)) originals.set(link, link.href); link.href = next; }
      });
      document.querySelectorAll<HTMLAnchorElement>('a[href^="https://apps.apple.com/"]').forEach(link => {
        const next = attributedAppleUrl(link.href, campaign, process.env.NEXT_PUBLIC_APPLE_PROVIDER_TOKEN || "");
        if (next !== link.href) { if (!originals.has(link)) originals.set(link, link.href); link.href = next; }
      });
    };
    decorate();
    const observer = new MutationObserver(decorate);
    observer.observe(document.body, { childList: true, subtree: true });
    const onStoreClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link) return;
      const url = new URL(link.href, window.location.origin);
      const store = url.hostname === "play.google.com" ? "android" : url.hostname === "apps.apple.com" ? "ios" : null;
      if (store) trackWebsiteEvent("app_store_click", { store, page_path: pathname });
    };
    document.addEventListener("click", onStoreClick);
    return () => {
      observer.disconnect();
      document.removeEventListener("click", onStoreClick);
      originals.forEach((href, link) => { if (link.isConnected) link.href = href; });
    };
  }, [pathname]);
  useEffect(() => {
    if (!enabled) return;
    // The Google library can read document.location independently of page_location.
    // Narrow the campaign landing URL before loading it. Leave functional URLs alone.
    const labels = bookingLabels(window.location.search);
    const tags = bookingCampaign(window.location.search);
    if (window.location.search && window.location.search !== "?" + tags) {
      if (!tags || !["/laundry/dombivli-east/pickup-delivery", "/book-pickup"].includes(pathname)) return;
      window.history.replaceState(window.history.state, "", pathname + "?" + tags + window.location.hash);
    }
    const pageLocation = window.location.origin + pathname + (tags ? "?" + tags : "");
    setTagReady(true);
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer!.push(arguments); };
    if (!lastPage.current) {
      window.gtag("consent", "default", {
        analytics_storage: "granted", ad_storage: "denied",
        ad_user_data: "denied", ad_personalization: "denied",
      });
      window.gtag("js", new Date());
    }
    window.gtag("config", measurementId, {
      // Attribute this landing only. Keep raw query strings and form values out of GA.
      ...labels,
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: pageLocation,
      page_referrer: "",
    });
    if (lastPage.current !== pathname) {
      lastPage.current = pathname;
      window.gtag("event", "page_view", { page_location: pageLocation, page_title: document.title });
      if (pathname === "/services" || pathname.startsWith("/services/")) {
        window.gtag("event", "service_view", { service_path: pathname });
      }
    }
    const click = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const channel = href.startsWith("tel:") ? "phone" : /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href) ? "whatsapp" : null;
      // Never send telephone numbers, message text, full URLs or form values.
      if (channel) trackWebsiteEvent("contact_click", { channel, page_path: pathname });
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [pathname]);
  return enabled && tagReady ? <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} referrerPolicy="no-referrer" strategy="afterInteractive" /> : null;
}

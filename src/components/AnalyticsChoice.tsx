"use client";

import { useEffect, useState } from "react";
import { clearCampaign } from "@/lib/attribution";
import { createPortal } from "react-dom";
import WebsiteAnalytics, { measurementId } from "./WebsiteAnalytics";
import styles from "./AnalyticsChoice.module.css";

const preference = "pezvo.analytics.v1";
const production = ["pezvo.in", "www.pezvo.in"];
type Choice = "allow" | "decline";

function applyChoice(choice: Choice) {
  const disabled = choice === "decline";
  Reflect.set(window, "ga-disable-" + measurementId, disabled);
  if (!disabled) return;
  clearCampaign();
  window.gtag = undefined;
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (name !== "_ga" && name !== "_ga_" + measurementId.slice(2)) continue;
    for (const domain of ["", "; Domain=pezvo.in"]) {
      document.cookie = name + "=; Max-Age=0; Path=/; SameSite=Lax" + domain;
    }
  }
}

export default function AnalyticsChoice() {
  const [active, setActive] = useState(false);
  const [open, setOpen] = useState(false);
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    if (!production.includes(location.hostname) || location.protocol !== "https:") return;
    setActive(true);
    const sync = () => {
      let value: string | null = null;
      try { value = localStorage.getItem(preference); } catch {}
      const yes = value === "allow";
      if (!yes && window.gtag) applyChoice("decline");
      if (yes) applyChoice("allow");
      setAllowed(yes);
      setOpen(!yes && value !== "decline" && !Reflect.get(navigator, "globalPrivacyControl"));
    };
    sync();
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === preference) sync();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function choose(choice: Choice) {
    try { localStorage.setItem(preference, choice); } catch {}
    applyChoice(choice);
    setAllowed(choice === "allow");
    setOpen(false);
  }

  if (!active) return null;
  return <>
    <button className={styles.manage} type="button" aria-expanded={open} onClick={() => setOpen(true)}>Cookie settings</button>
    {allowed && <WebsiteAnalytics />}
    {open && createPortal(<aside className={styles.panel} aria-label="Analytics cookies">
      <strong>{allowed ? "Analytics cookies are on" : "Allow analytics cookies?"}</strong>
      <p>Google Analytics helps PEZVO see which pages people visit and which links lead to enquiries. You can change your choice in Cookie settings. <a href="/privacy#analytics">Privacy policy</a></p>
      <div><button type="button" onClick={() => choose("decline")}>{allowed ? "Turn off" : "Decline"}</button>
      <button type="button" onClick={() => choose("allow")}>{allowed ? "Keep on" : "Allow analytics"}</button></div>
    </aside>, document.body)}
  </>;
}

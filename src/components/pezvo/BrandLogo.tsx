"use client";
import { useState } from "react";

/** Built into the site; shown when admin has not uploaded a logo, or if it fails to load. */
export const BUILT_IN_LOGO = "/brand/pezvo-logo.webp";

/** The PEZVO logo. Admin → Settings → Brand logo replaces it on every page (src). */
export default function BrandLogo({ priority = false, src = "" }: { priority?: boolean; footer?: boolean; src?: string }) {
  const [failed, setFailed] = useState(false);
  const shown = src && !failed ? src : BUILT_IN_LOGO;
  return <span className="pz-brand-logo">
    {/* eslint-disable-next-line @next/next/no-img-element -- the logo can come from the API, outside next/image's list */}
    <img src={shown} alt="PEZVO" width={1200} height={374} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" onError={() => setFailed(true)} />
  </span>;
}

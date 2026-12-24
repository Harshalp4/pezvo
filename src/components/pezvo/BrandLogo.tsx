import Image from "next/image";

/** The PEZVO wordmark (same artwork as the apps), transparent background. */
export default function BrandLogo({ priority = false, footer = false }: { priority?: boolean; footer?: boolean }) {
  const sizes = footer ? "(max-width: 640px) 190px, 220px" : "(max-width: 640px) 150px, (max-width: 1100px) 175px, 200px";
  return <span className="pz-brand-logo">
    <Image src="/brand/pezvo-wordmark.webp" alt="PEZVO — Premium Laundry & Dry Cleaning" width={1336} height={349} sizes={sizes} priority={priority} />
  </span>;
}

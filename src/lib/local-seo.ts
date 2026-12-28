import { getConfig } from "./api";
import { site } from "./site";

/**
 * Local search facts, kept in one place so the location pages, the schema,
 * llms.txt and the footer all say the same thing.
 *
 * Service area: the whole of pincode 421204 (Dombivli East) is served today,
 * confirmed by the owner and by the live API (GET /api/service-zones/active
 * lists one active zone, "Dombivli", pincode 421204). Kalyan and Dombivli West
 * pincodes (421201, 421202, 421203, 421301, 421304, 421306) are NOT serviceable
 * in the API yet, so no page may claim live pickup there.
 */
export const SERVED_PINCODE = "421204";

/**
 * India Post offices that use pincode 421204 (api.postalpincode.in, checked
 * 2026-12-28). Only these names are used as localities inside 421204; the
 * store's own address (Runwal Gardens) is also in 421204.
 */
export const POST_OFFICES_421204 = ["Manpada", "Nilje", "Khoni", "Padle"] as const;

/** How people search for the brand. Used in schema alternateName and one quiet footer line. */
export const ALSO_SEARCHED_AS = ["Pezvo laundry", "Pezvo app", "Pezo", "Peso", "Peiso"] as const;

/** Date the local pages and SEO copy were last reviewed. Shown on pages and used as sitemap lastmod. */
export const LOCAL_CONTENT_UPDATED = "2026-12-28";

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`PEZVO ${site.address.full}`)}`;

export type Turnaround = { standardHours: number; expressHours: number; specialtyHours: number };

/**
 * Delivery promises from the same admin settings the app reads
 * (delivery_hours_standard / _express / _specialty). Defaults match the
 * server defaults: 48h standard, 24h express, 72h specialty.
 */
export async function getTurnaround(): Promise<Turnaround> {
  const cfg = await getConfig();
  const n = (key: string, fallback: number) => {
    const v = Number(cfg[key]);
    return Number.isFinite(v) && v > 0 ? v : fallback;
  };
  return {
    standardHours: n("delivery_hours_standard", 48),
    expressHours: n("delivery_hours_express", 24),
    specialtyHours: n("delivery_hours_specialty", 72),
  };
}

/** areaServed for schema: the one pincode that is actually served. */
export const AREA_SERVED = {
  "@type": "Place",
  name: `Dombivli East ${SERVED_PINCODE}`,
  address: {
    "@type": "PostalAddress",
    postalCode: SERVED_PINCODE,
    addressLocality: "Dombivli East",
    addressRegion: site.state,
    addressCountry: site.country,
  },
} as const;

export type LocalFaq = { q: string; a: string };

/**
 * Per-service search copy for /services/[slug]: title, description and a short
 * local block. `{from}` is replaced with the cheapest live catalogue price.
 */
export const SERVICE_SEO: Record<string, { title: string; description: string; heading: string; local: string; faqs: LocalFaq[] }> = {
  "dry-cleaning": {
    title: "Dry Cleaning in Dombivli East: Suits, Sarees, Silk",
    description: "Dry cleaning in Dombivli East from ₹{from} a piece: suits, blazers, sarees, lehengas and silk. Free doorstep pickup across 421204, booked in the PEZVO app.",
    heading: "Dry cleaners near you in Dombivli East",
    local: "Looking for a dry cleaner near Runwal Gardens, Manpada or Nilje? PEZVO collects from your door anywhere in pincode 421204 and brings your pieces back pressed and packed. You can also hand them over at our store in R Galleria.",
    faqs: [
      { q: "How much does dry cleaning cost in Dombivli East?", a: "PEZVO lists dry cleaning by the piece, starting from ₹{from}. Blazers, sarees, lehengas and sherwanis have their own rates on the pricing page. The final price is confirmed after we check the fabric and detailing." },
      { q: "Do you dry clean suits and blazers?", a: "Yes. Blazers and two-piece suits are dry cleaned and pressed. Tell us about linings, stains or a deadline when you book so the team can plan the clean." },
    ],
  },
  "steam-ironing": {
    title: "Steam Ironing & Istri Service in Dombivli East",
    description: "Steam press and istri service in Dombivli East from ₹{from} a piece: shirts, trousers and sarees, collected from your door in 421204 and returned folded.",
    heading: "A press wala who comes to you",
    local: "Steam ironing is what most people in Dombivli call istri or press. Instead of walking a bundle to the local press wala or dhobi, book a pickup in the app: we collect your washed clothes, steam press them and return them folded or on hangers.",
    faqs: [
      { q: "Is this the same as an istri or press wala?", a: "It does the same job: your clean clothes come back pressed. PEZVO uses steam pressing, collects from your door in 421204 and lists a fixed rate per piece, so you know the price before you hand anything over." },
      { q: "Do you wash the clothes before ironing?", a: "No. Steam press is for clothes that are already clean. For garments that need cleaning, choose dry cleaning, which includes pressing." },
    ],
  },
  "shoe-cleaning": {
    title: "Shoe Cleaning & Sneaker Laundry in Dombivli East",
    description: "Shoe cleaning in Dombivli East from ₹{from}: sneakers, sports and formal shoes cleaned by hand. Free pickup and delivery across pincode 421204 with the PEZVO app.",
    heading: "Shoe laundry, picked up from your door",
    local: "Send your sneakers along with your clothes: add shoe cleaning to the same pickup in the app. We check the upper, sole and stitching first and tell you if a pair isn't suitable.",
    faqs: [
      { q: "How much is shoe cleaning?", a: "Shoe cleaning is listed from ₹{from}. Confirm with the team whether your quote is per pair or per shoe, and mention the material and any damage." },
      { q: "Can I add shoes to a laundry pickup?", a: "Yes. Add them to the same order in the app, so one pickup collects your clothes and shoes." },
    ],
  },
  "home-linen": {
    title: "Blanket, Bedsheet & Linen Cleaning, Dombivli East",
    description: "Blanket, bedsheet, quilt and pillow cover cleaning in Dombivli East from ₹{from} a piece. Free doorstep pickup across 421204; book in the PEZVO app or call us.",
    heading: "Bulky linen, without the trip",
    local: "Double blankets and bedsheets are heavy to carry to a laundry. Book a pickup anywhere in 421204 and we collect them from your door. Share sizes and filling so the team can confirm the rate.",
    faqs: [
      { q: "Do you clean double blankets and quilts?", a: "Yes. Single and double blankets and bedsheets have separate rates on the pricing page. Filled quilts are checked before cleaning." },
      { q: "How do I send linen for cleaning?", a: "Book a pickup in the app, add the pieces and keep care labels attached. We collect them from your address in 421204." },
    ],
  },
  "curtain-cleaning": {
    title: "Curtain Cleaning in Dombivli East, Pickup & Drop",
    description: "Curtain cleaning in Dombivli East from ₹{from} a panel. Share sizes and the lining; we collect from your home in 421204 and return them cleaned and folded.",
    heading: "Curtains cleaned without leaving home",
    local: "Take the curtains down, count the panels and book a pickup in the app. We collect them from your home in 421204. Removal and re-hanging are not included unless agreed with the team.",
    faqs: [
      { q: "How is curtain cleaning priced?", a: "Curtains are listed per panel, from ₹{from}. Heavy, lined or very long panels may be quoted individually after inspection." },
      { q: "Do you take the curtains down?", a: "No, please take them down before pickup. Removal and re-hanging are not part of the standard service." },
    ],
  },
  "carpet-cleaning": {
    title: "Carpet & Sofa Cover Cleaning in Dombivli East",
    description: "Carpet and rug cleaning in Dombivli East, priced per sq ft from ₹{from}, plus removable sofa covers per seat. Pickup and delivery across 421204 with PEZVO.",
    heading: "Rugs and sofa covers, collected",
    local: "Measure the rug or count the seats on your removable sofa covers, then book a pickup in the app. This is a pick-up-and-clean service; we don't clean sofas at your home.",
    faqs: [
      { q: "How is carpet cleaning charged?", a: "Carpets are priced per square foot, from ₹{from}. Sofa covers are priced per seat. Share dimensions when you book." },
      { q: "Do you clean sofas at home?", a: "No. We clean removable sofa covers and carpets that we collect. On-site upholstery cleaning isn't offered." },
    ],
  },
  "leather-care": {
    title: "Leather Jacket Cleaning & Care in Dombivli East",
    description: "Leather jacket cleaning in Dombivli East from ₹{from}. Each piece is assessed for finish and colour before treatment. Free doorstep pickup across 421204.",
    heading: "Leather, assessed before it's cleaned",
    local: "Leather is assessed piece by piece. Tell us about earlier treatments or colour loss when you book, and we'll confirm whether it can be cleaned before we start.",
    faqs: [
      { q: "How much does leather jacket cleaning cost?", a: "Leather jacket care is listed from ₹{from}. The final quote depends on the leather and its condition." },
      { q: "Can every leather item be cleaned?", a: "Not always. Some finishes react badly to cleaning. We check the piece and discuss any risk with you first." },
    ],
  },
  "soft-toy-cleaning": {
    title: "Soft Toy & Teddy Cleaning in Dombivli East",
    description: "Soft toy and teddy bear cleaning in Dombivli East from ₹{from}, priced by size. Flag batteries or sound boxes; we collect from your home in pincode 421204.",
    heading: "Teddy goes to the cleaners",
    local: "Small, medium and large soft toys have their own rates. Remove batteries where you can and tell us about sound boxes or loose seams before pickup.",
    faqs: [
      { q: "How much is soft toy cleaning?", a: "Soft toys are priced by size, from ₹{from} for a small toy. Large toys cost more." },
      { q: "Can toys with batteries be cleaned?", a: "Remove batteries if you can and mention any sound or music unit. Some toys aren't suitable for cleaning, and we'll tell you before we start." },
    ],
  },
};

export const fillFrom = (text: string, from: number | null) =>
  text.replaceAll("₹{from}", from != null && Number.isFinite(from) ? `₹${from}` : "listed rates").replaceAll("{from}", from != null && Number.isFinite(from) ? String(from) : "");

/** The new location pages. Kept small on purpose: one hub, two distinct intents (pickup/app and occasion wear). Per-service local intent lives on /services/[slug] to avoid two pages competing for the same search, one honest out-of-area page. */
export const LOCAL_PAGES = [
  { path: "/laundry/dombivli-east", name: "Laundry in Dombivli East" },
  { path: "/laundry/dombivli-east/pickup-delivery", name: "Laundry pickup & delivery" },
  { path: "/laundry/dombivli-east/saree-suit-wedding-dry-cleaning", name: "Saree, suit & wedding dry cleaning" },
  { path: "/laundry/kalyan-dombivli-west", name: "Kalyan & Dombivli West" },
] as const;

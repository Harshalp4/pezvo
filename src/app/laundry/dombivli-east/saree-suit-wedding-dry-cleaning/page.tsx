import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { RefreshClosing } from "@/components/pezvo/RefreshSections";
import { AreaLinks, BookActions, Breadcrumb, LocalFaqs, RateTable } from "@/components/local/LocalBits";
import JsonLd from "@/components/seo/JsonLd";
import { getServices } from "@/lib/api";
import { canonicalUrl, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { AREA_SERVED, LOCAL_CONTENT_UPDATED, SERVED_PINCODE, getTurnaround } from "@/lib/local-seo";

export const revalidate = 3600;
const PATH = "/laundry/dombivli-east/saree-suit-wedding-dry-cleaning";
export const metadata = pageMetadata(
  "Saree, Suit & Wedding Dry Cleaning in Dombivli East",
  "Dry cleaning for sarees, blazers, suits, lehengas and sherwanis in Dombivli East. Per-piece prices, free doorstep pickup across 421204, and specialty care.",
  PATH,
);

const OCCASION = /saree|blazer|lehenga|sherwani|blouse|tie/i;

export default async function OccasionWear() {
  const [{ services, live }, t] = await Promise.all([getServices(), getTurnaround()]);
  const faqs = [
    { q: "What is the difference between a normal, heavy and diamond saree?", a: "They are the categories on our rate card for sarees with more decoration or handling: heavier embroidery, zari or stonework moves a saree up a category. Weight alone doesn't decide it. The team confirms which category applies when they see the saree, before cleaning starts." },
    { q: "How early should I send an outfit before a wedding or function?", a: `Allow at least the standard ${t.standardHours} hours, and more for heavily decorated pieces, which can take up to ${t.specialtyHours} hours. Tell us the date of the function when you book so the team can confirm a return time.` },
    { q: "Do you clean suits and blazers for office or interviews?", a: "Yes. Normal and heavy blazers are listed separately, trousers are priced per piece, and a steam press alone is available if the suit is already clean." },
    { q: "What should I tell you after a wedding?", a: "Point out marks from food, makeup or haldi, count every separate piece such as the blouse and dupatta, and mention glued stones or metallic work. Keep jewellery and detachable accessories at home." },
    { q: "Can I bring the outfit to the store instead?", a: `Yes. Bring it to ${site.address.full}, open ${site.hours.display}, and talk it through with the team at the counter.` },
  ];
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "Saree, suit and wedding outfit dry cleaning", serviceType: "Dry cleaning", url: canonicalUrl(PATH), provider: { "@id": `${site.url}/#business` }, areaServed: AREA_SERVED }}/>
    <Breadcrumb items={[{ name: "Home", path: "/" }, { name: "Laundry in Dombivli East", path: "/laundry/dombivli-east" }, { name: "Saree, suit & wedding dry cleaning", path: PATH }]}/>
    <PageHeader kicker={`OCCASION WEAR · DOMBIVLI EAST ${SERVED_PINCODE}`} lead="Sarees, suits & wedding outfits," accent="cleaned with care." image="/gallery/wedding-cream.webp"
      sub="Silk and Navvari sarees, blazers and two-piece suits, lehengas, gowns and sherwanis. We look at the fabric and the decoration before we recommend a clean, and confirm the price first.">
      <BookActions/>
    </PageHeader>
    <section className="pz-section"><div className="pz-container local-copy">
      <h2>Clothes you can’t replace deserve a conversation first</h2>
      <p>Occasion wear is where a cheap clean costs the most. Zari can tarnish, glued stones can lift and dark dyes can bleed onto light borders. That’s why every saree, lehenga or sherwani we collect in Dombivli East is checked before it’s cleaned, and anything risky is discussed with you first.</p>
      <h3>Sarees</h3>
      <p>Our rate card lists sarees as normal, heavy, diamond and Navvari, because a plain cotton saree and a stone-worked Banarasi need very different handling. If a saree only needs a crisp finish, a roll press or steam press is cheaper than dry cleaning. For storage between occasions, read <Link href="/blog/silk-saree-care">how to store a silk saree</Link>.</p>
      <h3>Blazers and suits</h3>
      <p>Normal and heavy blazers are priced separately; trousers and shirts are priced per piece. A blazer worn once often needs a press rather than a full clean. See <Link href="/blog/professional-blazer-care">does your blazer need cleaning or just a press?</Link></p>
      <h3>Wedding outfits</h3>
      <p>Lehengas, gowns, anarkalis and sherwanis come in normal and heavy categories. After the function, use our <Link href="/blog/wedding-outfit-aftercare">wedding aftercare checklist</Link> before handing the outfit over.</p>
    </div></section>
    <section className="pz-section local-band" id="prices"><div className="pz-container">
      <div className="refresh-heading"><div><p className="pz-eyebrow">OCCASION WEAR PRICES</p><h2>Per-piece rates</h2></div><p>{live ? "Current listed rates" : "Indicative catalogue rates"} from the same catalogue as our <Link href="/pricing">price list</Link>. The category for your piece is confirmed after inspection. <Link href="/blog/understanding-garment-pricing">How categories work</Link>.</p></div>
      <div className="local-rate-grid">
        <RateTable services={services} service="Dry Clean" caption="Dry cleaning" only={n => OCCASION.test(n)}/>
        <RateTable services={services} service="Steam Press" caption="Steam press only" only={n => OCCASION.test(n)}/>
      </div>
    </div></section>
    <LocalFaqs faqs={faqs} heading="Occasion wear, answered"/>
    <section className="pz-section" style={{ paddingTop: 0 }}><div className="pz-container"><AreaLinks current={PATH}/><p className="local-updated">Last updated {new Date(LOCAL_CONTENT_UPDATED).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p></div></section>
    <RefreshClosing/>
  </>;
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getServices } from "@/lib/api";
import { CARE_SERVICES } from "@/lib/care-services";
import { POST_OFFICES_421204, SERVICE_SEO, SERVED_PINCODE, fillFrom, getTurnaround } from "@/lib/local-seo";
import { LocalFacts, LocalFaqs, cheapest } from "./LocalBits";
import "./local.css";

/** Home page: the "laundry near me" block with the local facts and links to the area pages. */
export async function LaundryNearMe() {
  const t = await getTurnaround();
  return <section className="pz-section local-band" id="near-me"><div className="pz-container">
    <div className="refresh-heading"><div><p className="pz-eyebrow">LAUNDRY NEAR YOU</p><h2>Laundry &amp; dry cleaning in Dombivli East {SERVED_PINCODE}</h2></div>
      <p>Free doorstep pickup anywhere in {SERVED_PINCODE}, including {POST_OFFICES_421204.join(", ")} and Runwal Gardens. Or walk in to our store.</p></div>
    <LocalFacts t={t}/>
    <ul className="local-links" style={{ marginTop: 26 }}>
      <li><Link href="/laundry/dombivli-east">Laundry in Dombivli East</Link></li>
      <li><Link href="/laundry/dombivli-east/pickup-delivery">Pickup &amp; delivery app</Link></li>
      <li><Link href="/laundry/dombivli-east/saree-suit-wedding-dry-cleaning">Saree, suit &amp; wedding dry cleaning</Link></li>
      <li><Link href="/services/steam-ironing">Istri &amp; steam press</Link></li>
      <li><Link href="/laundry/kalyan-dombivli-west">Kalyan &amp; Dombivli West</Link></li>
    </ul>
  </div></section>;
}

/** Service pages: a local block with a unique paragraph, the local facts and two FAQs (with FAQPage schema). */
export async function ServiceLocal({ slug }: { slug: string }) {
  const seo = SERVICE_SEO[slug];
  const care = CARE_SERVICES.find(s => s.slug === slug);
  if (!seo || !care) return null;
  const [{ services }, t] = await Promise.all([getServices(), getTurnaround()]);
  const from = cheapest(services, care.catalogue);
  return <>
    <section className="pz-section local-band"><div className="pz-container">
      <div className="local-copy"><p className="pz-eyebrow">IN DOMBIVLI EAST {SERVED_PINCODE}</p><h2>{seo.heading}</h2><p>{fillFrom(seo.local, from)}</p></div>
      <LocalFacts t={t}/>
      <p style={{ marginTop: 22 }}><Link className="pz-text-link" href="/laundry/dombivli-east">Laundry in Dombivli East <ArrowUpRight size={15}/></Link></p>
    </div></section>
    <LocalFaqs faqs={seo.faqs.map(f => ({ q: f.q, a: fillFrom(f.a, from) }))} heading={`${care.name}, answered`}/>
  </>;
}

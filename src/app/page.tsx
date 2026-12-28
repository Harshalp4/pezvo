import LaundryProcess from "@/components/pezvo/LaundryProcess";
import { pageMetadata } from "@/lib/seo";
import { LaundryNearMe } from "@/components/local/LocalSections";
import AppShowcase from "@/components/pezvo/AppShowcase";
import Link from "next/link";
import Image from "next/image";
import RefreshHero from "@/components/pezvo/RefreshHero";
import { ServiceCollection, ProcessOverview, CarePromises, LocalCoverage, Questions, RefreshClosing } from "@/components/pezvo/RefreshSections";
import { getServices, rateRows } from "@/lib/api";
import { getLiveOffers } from "@/lib/offers";
import { OfferRibbon } from "@/components/offers/AppOffer";
import "@/components/offers/offers.css";
export const metadata = pageMetadata("Laundry & Dry Cleaning in Dombivli East, Free Pickup", "Laundry, dry cleaning, steam press (istri) and shoe cleaning in Dombivli East 421204. Free doorstep pickup and delivery in the PEZVO app, or visit our store.", "/");
export const revalidate=3600;
export default async function Home(){const [{services,live},offers]=await Promise.all([getServices(),getLiveOffers()]);const picks=[{service:"Steam Press",item:"Shirt",image:"/pricing/shirt.webp",label:"Shirt steam ironing"},{service:"Dry Clean",item:"Blazer (Normal)",image:"/pricing/blazer.webp",label:"Blazer dry cleaning"},{service:"Dry Clean",item:"Saree (Normal)",image:"/pricing/saree-normal.webp",label:"Saree dry cleaning"}];return <>
<RefreshHero/>
<AppShowcase/>
{offers.length>0&&<div className="pz-container pz-home-offer"><OfferRibbon offers={offers}/></div>}
<section className="pz-section"><div className="pz-container"><div className="refresh-heading"><div><p className="pz-eyebrow">OUR SERVICES</p><h2>Everyday essentials.<br/><em>Extra-special pieces.</em></h2></div><div><p>From a perfectly pressed shirt to your favourite pair of shoes. Find the care that fits.</p><Link className="pz-text-link" href="/services">Discover all our services</Link></div></div><ServiceCollection/></div></section>
<LaundryProcess/><CarePromises/><ProcessOverview/>
<section className="pz-section refresh-prices"><div className="pz-container"><div className="refresh-heading"><div><p className="pz-eyebrow">GOOD CARE. CLEAR PRICES.</p><h2>A little luxury.<br/><em>Without the guesswork.</em></h2></div><Link className="pz-text-link" href="/pricing">View the complete rate card</Link></div><div className="refresh-price-grid">{picks.map(item=>{const s=services.find(x=>x.name===item.service);const rate=s&&rateRows(s).find(r=>r.name===item.item);return rate&&<Link href={`/pricing?service=${encodeURIComponent(item.service)}#care-catalogue`} className="refresh-price-card" key={item.label}><Image src={item.image} width={280} height={280} alt={item.item}/><div><span>{item.service}</span><h3>{item.label}</h3><p><strong>₹{rate.price}</strong> / piece</p></div></Link>})}</div><p className="pz-note">{live?"Listed catalogue rates.":"Indicative catalogue rates."} Final prices and care requirements confirmed before cleaning.</p></div></section>
<section className="refresh-business"><div className="pz-container"><div><p className="pz-eyebrow">CARE FOR YOUR BUSINESS, TOO</p><h2>More pieces.<br/><em>The same attention.</em></h2><p>Uniforms, workplace garments or linen for your business. Tell us the items, quantities and frequency, and let’s discuss a suitable arrangement.</p><Link className="pz-button" href="/business">Discuss commercial care</Link></div><Image src="/gallery/linen-folded.webp" alt="Neatly folded white linen" width={1200} height={800}/></div></section>
<LocalCoverage/><LaundryNearMe/><Questions/><RefreshClosing/></>}

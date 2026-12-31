import AnalyticsChoice from "../AnalyticsChoice";
import Link from "next/link";
import BrandLogo from "@/components/pezvo/BrandLogo";
import { ArrowUpRight, Phone } from "lucide-react";
import { SocialIcon, StoreIcon, WhatsAppIcon, type SocialName } from "@/components/brand/SocialIcons";
import { site, whatsappLink } from "@/lib/site";
import { FooterAreas } from "@/components/local/LocalBits";
import { ALSO_SEARCHED_AS } from "@/lib/local-seo";
const socials: {name:SocialName; label:string}[] = [{name:"facebook",label:"Facebook"},{name:"linkedin",label:"LinkedIn"},{name:"instagram",label:"Instagram"},{name:"x",label:"X"},{name:"youtube",label:"YouTube"}];
export default function Footer() {
  const activeSocials = socials.filter(s=>site.social[s.name]);
  return <footer className="pz-footer"><div className="pz-container pz-footer-grid">
    <div className="pz-footer-brand"><Link href="/" aria-label="PEZVO home"><BrandLogo footer/></Link><p>A little more care for your clothes.<br/>A little more time for you.</p><span>PREMIUM LAUNDRY & DRY CLEANING</span><address className="footer-address">{site.address.line1}, {site.address.line2}<br/>{site.address.locality}, {site.state} {site.address.pincode}</address></div>
    <div><h2>Explore</h2>{[["Services","/services"],["Pricing","/pricing"],["How it works","/how-it-works"],["The care journal","/blog"],["Get the app","/app"]].map(([t,h])=><Link key={h} href={h}>{t}</Link>)}</div>
    <div><h2>PEZVO</h2>{[["Our story","/about"],["Our store","/stores"],["Partnership enquiries","/franchise"],["The care gallery","/gallery"],["For business","/business"],["Questions & answers","/faq"]].map(([t,h])=><Link key={h} href={h}>{t}</Link>)}</div>
    <div><h2>Let’s talk</h2><a href={`tel:${site.phone}`}><Phone size={15}/>{site.phoneDisplay}</a><a href={whatsappLink("Hi PEZVO, I’d like to enquire about garment care in Dombivli East.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon width={18} height={18}/>Chat on WhatsApp <ArrowUpRight size={14}/></a><Link href="/stores">Dombivli East, Maharashtra</Link><p className="pz-footer-hours">{site.hours.display}</p></div>
  </div>
  <FooterAreas alsoSearchedAs={ALSO_SEARCHED_AS}/>
  <div className="pz-container"><div className="footer-connect"><div className="footer-connect-copy"><p className="pz-eyebrow">A LITTLE CARE. ALWAYS CLOSE.</p><h2>PEZVO, wherever life takes you.</h2><Link href="/app">Explore the app <ArrowUpRight size={16}/></Link></div><div className="footer-connect-links"><div className="footer-socials" aria-label="PEZVO social channels">{(activeSocials.length?activeSocials:socials).map(s=>site.social[s.name]?<a href={site.social[s.name]} aria-label={`PEZVO on ${s.label}`} key={s.name} target="_blank" rel="noopener noreferrer"><SocialIcon name={s.name}/></a>:<span key={s.name} className="footer-social-pending" role="img" aria-label={`${s.label} link coming soon`} title={`${s.label} — coming soon`}><SocialIcon name={s.name}/></span>)}</div>{!activeSocials.length&&<p className="footer-social-note">Social channels coming soon.</p>}<div className="footer-app-badges">{[{name:"Google Play",url:site.playStore,apple:false},{name:"App Store",url:site.appStore,apple:true}].map(store=><a key={store.name} href={store.url||"/app#downloads"} className="footer-store-badge" aria-label={store.url?`Download PEZVO on ${store.name}`:`PEZVO on ${store.name}: coming soon. View app details.`} {...(store.url?{target:"_blank",rel:"noopener noreferrer"}:{})}><StoreIcon apple={store.apple}/><span><small>{store.url?(store.apple?"DOWNLOAD ON THE":"GET IT ON"):"COMING SOON ON"}</small><strong>{store.name}</strong></span></a>)}</div></div></div></div>
  <div className="pz-container pz-footer-bottom"><p>© {new Date().getFullYear()} PEZVO. All rights reserved.</p><div><Link href="/privacy">Privacy policy</Link><AnalyticsChoice /><Link href="/terms">Terms of service</Link></div><span>{site.promise}</span></div></footer>;
}

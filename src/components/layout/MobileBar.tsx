import { ArrowUpRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/SocialIcons";
import { APP_URL, site, whatsappLink } from "@/lib/site";
export default function MobileBar() {return <>
  <nav className="contact-dock" aria-label="Quick contact"><a className="contact-dock-whatsapp" href={whatsappLink("Hi PEZVO, I'd like help with garment care in Dombivli East.")} target="_blank" rel="noopener noreferrer" aria-label="Chat with PEZVO on WhatsApp"><WhatsAppIcon/><span>WhatsApp</span></a><a className="contact-dock-call" href={`tel:${site.phone}`} aria-label={`Call PEZVO on ${site.phoneDisplay}`}><Phone size={23}/><span>Call PEZVO</span></a></nav>
  <nav className="pz-mobile-book pz-contact-mobile" aria-label="Booking and contact"><a className="mobile-contact-link" href={`tel:${site.phone}`}><Phone size={20}/><span>Call</span></a><a className="mobile-contact-link mobile-contact-whatsapp" href={whatsappLink("Hi PEZVO, I'd like help with a pickup in Dombivli East.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon width={21} height={21}/><span>WhatsApp</span></a><a className="pz-button" href={APP_URL}>Book a pickup <ArrowUpRight size={17}/></a></nav>
  </>}

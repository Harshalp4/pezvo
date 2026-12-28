import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Action from "@/components/pezvo/Action";
import BusinessEnquiryForm from "@/components/pezvo/BusinessEnquiryForm";
import BrandDrop from "@/components/pezvo/BrandDrop";
import { site, whatsappLink } from "@/lib/site";
import { LocalCoverage } from "@/components/pezvo/RefreshSections";

export const metadata = pageMetadata("Contact PEZVO Laundry in Dombivli East 421204", "Call or WhatsApp PEZVO on +91 91850 57060 for laundry, dry cleaning and pickups in Dombivli East 421204, or visit our store at R Galleria, Runwal Gardens.", "/contact");

export default async function Contact() {

  return <>
    <PageHeader kicker="LET’S TALK" lead="Good care starts" accent="with a conversation." sub="A question about a delicate fabric? Ready for your first pickup? We’re here to help, 9am–9pm, every day." />
    <section className="pz-section">
      <div className="pz-container pz-content-grid">
        <div>
          <div className="pz-contact-block"><h2>CALL OUR TEAM</h2><a href={`tel:${site.phone}`}>{site.phoneDisplay}</a></div>
          <div className="pz-contact-block"><h2>CHAT WITH US</h2><a href={whatsappLink("Hi PEZVO, I’d like to enquire about a pickup.")} target="_blank" rel="noopener noreferrer">Start a WhatsApp conversation ↗</a>{site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}</div>
          <div className="pz-contact-block"><h2>VISIT THE TEAM</h2><address>{site.address.line1}<br />{site.address.line2}<br />{site.address.locality} – {site.address.pincode}</address><a className="pz-text-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.full)}`} target="_blank" rel="noopener noreferrer">Find us on Maps ↗</a></div>
        </div>
        <div className="pz-contact-panel">
          <span className="pz-gold"><BrandDrop /></span>
          <h2>One less thing<br /><em>on your list.</em></h2>
          <p>Leave your number and tell us what needs care. We’ll confirm your service, price and pickup details with you.</p>
          <Action source="contact">Request a callback</Action>
          <p className="pz-note">A request is not a confirmed booking. Our team confirms availability before collection.</p>
        </div>
      </div>
    </section>
    <div className="pz-section pz-contact-enquiry-section">
      <div className="pz-container"><BusinessEnquiryForm /></div>
    </div>
    <LocalCoverage />
  </>;
}

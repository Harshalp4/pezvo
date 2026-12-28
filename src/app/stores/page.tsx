import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import { LocalCoverage, RefreshClosing } from "@/components/pezvo/RefreshSections";
import PincodeCheck from "@/components/home/PincodeCheck";
export const metadata = pageMetadata("PEZVO Store at Runwal Gardens, Dombivli East", "Visit PEZVO at F1-27, R Galleria, Runwal Gardens, Dombivli East 421204, open 9am–9pm daily. Drop off dry cleaning and ironing, or book a doorstep pickup.", "/stores");
export default function Stores(){return <><PageHeader kicker="YOUR LOCAL PEZVO" lead="A fresh start," accent="close to home." sub="Find our Runwal Gardens store and speak with the people looking after your favourites. Currently serving Dombivli East."/><LocalCoverage/><section className="pz-section"><div className="pz-container refresh-detail-grid"><div><p className="pz-eyebrow">PICKUP AVAILABILITY</p><h2>Let’s check<br/><em>your address.</em></h2><p>Enter your pincode. Exact collection arrangements are confirmed by our team.</p></div><div className="refresh-care-note"><PincodeCheck variant="panel" source="store-coverage"/></div></div></section><RefreshClosing/></>}

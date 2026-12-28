import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";
import { ServiceCollection, RefreshClosing } from "@/components/pezvo/RefreshSections";
import { CARE_SERVICES } from "@/lib/care-services";
export const metadata = pageMetadata("Laundry & Dry Cleaning Services in Dombivli East", "Dry cleaning, steam press (istri), shoe, curtain, carpet, linen and leather cleaning in Dombivli East 421204, with free doorstep pickup and delivery.", "/services");
export default async function Services({searchParams}:{searchParams:Promise<{service?:string}>}){const {service}=await searchParams;const matched=CARE_SERVICES.find(s=>s.catalogue===service);if(matched)redirect(`/services/${matched.slug}`);return <><PageHeader kicker="THE PEZVO CARE COLLECTION" lead="Good care, for all" accent="the things you love." sub="Explore our services, understand the care involved and find the right option for your next pickup in Dombivli East."/><section className="pz-section"><div className="pz-container"><ServiceCollection all/></div></section><RefreshClosing/></>}

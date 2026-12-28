import type { Metadata } from "next";
import { site, INDEXABLE_SITE } from "./site";
import { CARE_SERVICES } from "./care-services";
import { FALLBACK_SERVICES } from "./pricing.fallback";
import { ALSO_SEARCHED_AS, AREA_SERVED } from "./local-seo";

/** Absolute, self-referencing canonical. The home page is https://pezvo.in (Next renders the root without a slash; the sitemap matches). */
export const canonicalUrl = (path: string) => path === "/" ? site.url : `${site.url}${path}`;

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {title:path==="/"?{absolute:`${title} | PEZVO`}:title,description,alternates:{canonical:canonicalUrl(path)},robots:{index:INDEXABLE_SITE,follow:true},
    openGraph:{title:`${title} | PEZVO`,description,url:canonicalUrl(path),type:"website",siteName:site.name,locale:"en_IN",images:[{url:"/opengraph-image",width:1200,height:630,alt:"PEZVO — premium laundry and dry cleaning in Dombivli East"}]},
    twitter:{card:"summary_large_image",title:`${title} | PEZVO`,description,images:["/opengraph-image"]}};
}

/** Price band from the committed catalogue mirror (cheapest and dearest per-piece rate). */
function priceRange() {
  const prices = FALLBACK_SERVICES.flatMap(s => s.garmentTypes?.length ? s.garmentTypes.map(g => g.priceOverride ?? s.pricePerPiece) : [s.pricePerPiece]).filter(p => p > 0);
  return prices.length ? `₹${Math.min(...prices)}–₹${Math.max(...prices)} per item` : undefined;
}

export function businessSchema() {
  const id = `${site.url}/#business`;
  return {"@context":"https://schema.org","@graph":[
    {"@type":"DryCleaningOrLaundry","@id":id,name:site.name,alternateName:["Pezvo",...ALSO_SEARCHED_AS],url:site.url,description:site.description,slogan:site.promise,
      logo:`${site.url}/brand/pezvo-logo-full.png`,image:`${site.url}/brand/pezvo-logo-full.png`,telephone:site.phone,...(site.email?{email:site.email}:{}),
      priceRange:priceRange(),currenciesAccepted:"INR",paymentAccepted:"Cash, UPI",
      address:{"@type":"PostalAddress",streetAddress:`${site.address.line1}, ${site.address.line2}`,addressLocality:site.address.locality,addressRegion:site.state,postalCode:site.address.pincode,addressCountry:site.country},
      areaServed:AREA_SERVED,
      openingHoursSpecification:[{"@type":"OpeningHoursSpecification",dayOfWeek:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],opens:site.hours.open,closes:site.hours.close}],
      contactPoint:[{"@type":"ContactPoint",telephone:site.phone,contactType:"customer service",areaServed:"IN"}],
      ...(Object.values(site.social).some(Boolean)?{sameAs:Object.values(site.social).filter(Boolean)}:{}),hasMap:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.full)}`,
      hasOfferCatalog:{"@type":"OfferCatalog",name:"Laundry and dry cleaning services",itemListElement:CARE_SERVICES.map(s=>({"@type":"Offer",itemOffered:{"@type":"Service",name:s.name,url:`${site.url}/services/${s.slug}`}}))}},
    {"@type":"MobileApplication","@id":`${site.url}/#app`,name:"PEZVO: Laundry & Dry Cleaning",operatingSystem:"Android, iOS",applicationCategory:"LifestyleApplication",url:`${site.url}/app`,
      installUrl:[site.playStore,site.appStore].filter(Boolean),offers:{"@type":"Offer",price:"0",priceCurrency:"INR"},publisher:{"@id":id}},
    {"@type":"WebSite","@id":`${site.url}/#website`,url:site.url,name:site.name,alternateName:["Pezvo","Pezvo Laundry"],inLanguage:"en-IN",publisher:{"@id":id}},
  ]};
}
export function breadcrumbSchema(items: {name:string;path:string}[]) {
  return {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:items.map((item,i)=>({"@type":"ListItem",position:i+1,name:item.name,item:canonicalUrl(item.path)}))};
}

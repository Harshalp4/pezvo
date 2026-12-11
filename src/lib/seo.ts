import type { Metadata } from "next";
import { site, INDEXABLE_SITE } from "./site";
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {title:path==="/"?{absolute:`${title} | PEZVO`}:title,description,alternates:{canonical:path},robots:{index:INDEXABLE_SITE,follow:true},
    openGraph:{title:`${title} | PEZVO`,description,url:`${site.url}${path}`,type:"website",siteName:site.name,locale:"en_IN",images:[{url:"/opengraph-image",width:1200,height:630,alt:"PEZVO — premium laundry and dry cleaning in Dombivli East"}]},
    twitter:{card:"summary_large_image",title:`${title} | PEZVO`,description,images:["/opengraph-image"]}};
}
export function businessSchema() {
  return {"@context":"https://schema.org","@graph":[
    {"@type":"DryCleaningOrLaundry","@id":`${site.url}/#business`,name:site.name,url:site.url,description:site.description,slogan:site.promise,
      logo:`${site.url}/brand/pezvo-logo-droplet.png`,image:`${site.url}/brand/pezvo-logo-droplet.png`,telephone:site.phone,
      address:{"@type":"PostalAddress",streetAddress:`${site.address.line1}, ${site.address.line2}`,addressLocality:site.address.locality,addressRegion:site.state,postalCode:site.address.pincode,addressCountry:site.country},
      areaServed:{"@type":"AdministrativeArea",name:"Dombivli East"},
      openingHoursSpecification:[{"@type":"OpeningHoursSpecification",dayOfWeek:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],opens:site.hours.open,closes:site.hours.close}],
      contactPoint:[site.phone,site.phoneAlt].map(telephone=>({"@type":"ContactPoint",telephone,contactType:"customer service"})),
      sameAs:Object.values(site.social).filter(Boolean),hasMap:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.full)}`},
    {"@type":"WebSite","@id":`${site.url}/#website`,url:site.url,name:site.name,inLanguage:"en-IN",publisher:{"@id":`${site.url}/#business`}},
  ]};
}
export function breadcrumbSchema(items: {name:string;path:string}[]) {
  return {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:items.map((item,i)=>({"@type":"ListItem",position:i+1,name:item.name,item:`${site.url}${item.path}`}))};
}

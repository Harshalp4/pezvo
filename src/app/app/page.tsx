import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Download, Smartphone, ArrowUpRight } from "lucide-react";
import { APP_URL, site, whatsappLink } from "@/lib/site";
import AppShowcase from "@/components/pezvo/AppShowcase";
export const metadata = pageMetadata('PEZVO App — Download for Android', 'Download the PEZVO Android app from Google Play, explore the app and book garment care in Dombivli East. iPhone app coming soon.', "/app");
export default function AppPage(){return <><AppShowcase page/>
<section className="pz-section refresh-app-download" id="downloads"><div className="pz-container refresh-app-download-grid"><div><p className="pz-eyebrow">YOUR NEXT CHAPTER IN CARE</p><h2>One place.<br/><em>Every little detail.</em></h2><p>Explore actual screens from the PEZVO customer app above. Download PEZVO for Android from Google Play, or use the web app below.</p>
<div className="refresh-download-options"><article><Smartphone size={24}/><h3>Use PEZVO on the web</h3><p>Open the existing PEZVO web app in your browser.</p><a href={APP_URL} className="pz-button">Open web app <ArrowUpRight size={17}/></a></article>
{[{name:"Android",url:site.playStore,store:"Google Play"},{name:"iPhone",url:site.appStore,store:"App Store"}].map(o=><article key={o.name}><Download size={24}/><h3>PEZVO for {o.name}</h3>{o.url?<><p>Get the app from {o.store}.</p><a className="pz-button" href={o.url} target="_blank" rel="noopener noreferrer">Download for {o.name}</a></>:<><span className="refresh-app-status">Coming soon</span><p>We’ll add the official {o.store} download here when the app is released.</p></>}</article>)}</div>
<a className="pz-text-link" href={whatsappLink("Hi PEZVO, I'd like to know when the mobile app is available.")} target="_blank" rel="noopener noreferrer">Ask us about app availability</a></div>
<figure className="refresh-app-film"><img src="/app-preview/simulator-review.png" alt="Actual PEZVO app pickup review screen" width="1206" height="2622" loading="lazy" style={{width:"100%",height:"auto",borderRadius:24}}/><figcaption>Actual simulator capture · demo account</figcaption><a href="/app-preview/pezvo-guided-app-tour.mp4" download className="pz-text-link">Download the complete app walkthrough</a></figure></div></section></>}

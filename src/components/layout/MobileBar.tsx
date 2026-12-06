import { ArrowUpRight } from "lucide-react";
import { APP_URL } from "@/lib/site";
export default function MobileBar() { return <div className="pz-mobile-book"><span>Your wardrobe,<br/><b>in good hands.</b></span><a className="pz-button" href={APP_URL}>Book a pickup <ArrowUpRight size={17}/></a></div>; }

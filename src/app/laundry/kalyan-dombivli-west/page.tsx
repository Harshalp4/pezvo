import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { RefreshClosing } from "@/components/pezvo/RefreshSections";
import { AreaLinks, Breadcrumb, LocalFaqs } from "@/components/local/LocalBits";
import { pageMetadata } from "@/lib/seo";
import { APP_URL, site, whatsappLink } from "@/lib/site";
import { LOCAL_CONTENT_UPDATED, SERVED_PINCODE, mapsLink } from "@/lib/local-seo";

const PATH = "/laundry/kalyan-dombivli-west";
export const metadata = pageMetadata(
  "Laundry in Kalyan & Dombivli West: Pickup Status",
  "Does PEZVO pick up laundry in Kalyan or Dombivli West? Not yet: we serve 421204 today. Check your pincode in the app or drop off at our Dombivli East store.",
  PATH,
);

/** Nearby pincodes and their India Post office names (api.postalpincode.in), with pickup status from the live API on 2026-12-28. */
const NEARBY = [
  { pin: "421201", offices: "Dombivali, Ramnagar, Thakurli, Tilaknagar" },
  { pin: "421202", offices: "Vishnunagar" },
  { pin: "421203", offices: "Dombivali I.A." },
  { pin: "421301", offices: "Kalyan City, Kalyan D.C., Kalyan Rs, Subhash Road" },
  { pin: "421306", offices: "Dwarli, Ganeshwadi, Katemanivali, Mangrul, Pisavli, Wadi" },
];

export default function KalyanDombivliWest() {
  const faqs = [
    { q: "Does PEZVO pick up laundry in Kalyan?", a: `Not yet. Doorstep pickup is open for pincode ${SERVED_PINCODE} (Dombivli East) only. The app checks your pincode when you add an address, so it will tell you as soon as your area opens.` },
    { q: "Can I still use PEZVO if I live in Dombivli West?", a: `Yes, by dropping off at our store: ${site.address.full}, open ${site.hours.display}. Prices are the same as for pickup orders.` },
    { q: "When will you start pickups in Kalyan and Dombivli West?", a: "We don't have a date to share. Send us a WhatsApp with your pincode and we'll keep it on the list of areas people are asking for." },
  ];
  return <>
    <Breadcrumb items={[{ name: "Home", path: "/" }, { name: "Kalyan & Dombivli West", path: PATH }]}/>
    <PageHeader kicker="KALYAN · DOMBIVLI WEST" lead="Laundry in Kalyan" accent="& Dombivli West."
      sub={`A straight answer: PEZVO picks up and delivers in pincode ${SERVED_PINCODE} (Dombivli East) today. Kalyan and Dombivli West aren't open for pickup yet. Here’s what you can do in the meantime.`}>
      <div className="refresh-actions"><a className="pz-button" href={APP_URL}>Check your pincode in the app</a><a className="pz-text-link" href={whatsappLink("Hi PEZVO, please let me know when pickup opens for my pincode: ")} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a></div>
    </PageHeader>
    <section className="pz-section"><div className="pz-container local-copy">
      <h2>Your options today</h2>
      <h3>1. Drop off at our Dombivli East store</h3>
      <p>Anyone can walk in. We’re at {site.address.full}, open {site.hours.display}. <a href={mapsLink} target="_blank" rel="noopener noreferrer">Get directions</a> or call <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a> before bringing a large order.</p>
      <h3>2. Have it picked up from a {SERVED_PINCODE} address</h3>
      <p>If you work in, or visit family in, Dombivli East {SERVED_PINCODE}, you can book a pickup to that address in the app.</p>
      <h3>3. Tell us you’re waiting</h3>
      <p>Send a WhatsApp with your pincode. Requests like yours decide which area opens next.</p>
      <h2 style={{ marginTop: 44 }}>Pickup status by pincode</h2>
      <table className="local-rates">
        <caption>Checked {new Date(LOCAL_CONTENT_UPDATED).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}. The app always has the current answer.</caption>
        <thead><tr><th scope="col">Pincode</th><th scope="col">India Post offices</th><th scope="col">Doorstep pickup</th></tr></thead>
        <tbody>
          <tr><td>{SERVED_PINCODE}</td><td>Manpada, Nilje, Khoni, Padle</td><td><Link href="/laundry/dombivli-east">Open</Link></td></tr>
          {NEARBY.map(n => <tr key={n.pin}><td>{n.pin}</td><td>{n.offices}</td><td>Not yet</td></tr>)}
        </tbody>
      </table>
    </div></section>
    <LocalFaqs faqs={faqs} heading="Kalyan and Dombivli West, answered"/>
    <section className="pz-section" style={{ paddingTop: 0 }}><div className="pz-container"><AreaLinks current={PATH}/></div></section>
    <RefreshClosing/>
  </>;
}

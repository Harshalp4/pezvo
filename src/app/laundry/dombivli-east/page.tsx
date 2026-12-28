import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { RefreshClosing } from "@/components/pezvo/RefreshSections";
import { AreaLinks, BookActions, Breadcrumb, LocalFacts, LocalFaqs, RateTable, cheapest } from "@/components/local/LocalBits";
import { getServices } from "@/lib/api";
import { getRewards } from "@/lib/offers";
import { CARE_SERVICES } from "@/lib/care-services";
import { pageMetadata } from "@/lib/seo";
import { APP_URL, site } from "@/lib/site";
import { LOCAL_CONTENT_UPDATED, POST_OFFICES_421204, SERVED_PINCODE, getTurnaround } from "@/lib/local-seo";

export const revalidate = 3600;
const PATH = "/laundry/dombivli-east";
export const metadata = pageMetadata(
  "Laundry & Dry Cleaning Near You in Dombivli East",
  "Laundry, dry cleaning and steam press in Dombivli East 421204 with free doorstep pickup and 48-hour delivery. Store at Runwal Gardens, open 9am–9pm daily.",
  PATH,
);

const POPULAR = new Set(["Shirt", "Pant", "Jeans", "Blazer (Normal)", "Saree (Normal)", "Blazer"]);

export default async function LaundryDombivliEast() {
  const [{ services, live }, t, r] = await Promise.all([getServices(), getTurnaround(), getRewards()]);
  const dc = cheapest(services, "Dry Clean"), sp = cheapest(services, "Steam Press");
  const areas = POST_OFFICES_421204.join(", ");
  const faqs = [
    { q: "Which areas of Dombivli do you pick up from?", a: `All of pincode ${SERVED_PINCODE} in Dombivli East, which includes the ${areas} post office areas and Runwal Gardens, where our store is. The app checks your pincode when you add your address. Kalyan and Dombivli West pincodes are not open for pickup yet.` },
    { q: "Is there a PEZVO laundry I can walk into?", a: `Yes. Our store is at ${site.address.full}, open ${site.hours.display}. You can drop off and collect there, or book a doorstep pickup.` },
    { q: "Is pickup and delivery free?", a: `Yes, doorstep pickup and delivery are free within ${SERVED_PINCODE} when you book in the PEZVO app or at app.pezvo.in. If an order has a minimum, the app shows it before you confirm.` },
    { q: "How long does laundry take?", a: `Standard orders come back in about ${t.standardHours} hours. Express delivery in ${t.expressHours} hours is available in the app for an extra charge shown at checkout. Some specialty pieces can take up to ${t.specialtyHours} hours; the app shows the delivery time for your order.` },
    { q: "Do you wash clothes by the kilo, like a dhobi?", a: `No. PEZVO prices every item individually. Everyday shirts and trousers can be dry cleaned${dc ? ` from ₹${dc}` : ""} or, if already washed, steam pressed${sp ? ` from ₹${sp}` : ""} a piece. The full list is on the pricing page.` },
    { q: "How do I pay?", a: "After pickup, once your items are counted and the price is confirmed. Pay by cash or UPI. Nothing is charged when you book." },
  ];
  return <>
    <Breadcrumb items={[{ name: "Home", path: "/" }, { name: "Laundry in Dombivli East", path: PATH }]}/>
    <PageHeader kicker={`PEZVO · DOMBIVLI EAST ${SERVED_PINCODE}`} lead="Laundry & dry cleaning" accent="in Dombivli East." image="/media/doorstep-care.webp"
      sub={`Free doorstep pickup and delivery across pincode ${SERVED_PINCODE}, or drop in at our Runwal Gardens store. Dry cleaning, steam press, shoes, linen and curtains, priced per piece.`}>
      <BookActions/>
    </PageHeader>
    <section className="pz-section"><div className="pz-container">
      <LocalFacts t={t}/>
      <div className="local-copy" style={{ marginTop: 48 }}>
        <h2>A laundry near you, without the trip</h2>
        <p>PEZVO is a laundry and dry cleaning service based at R Galleria, Runwal Gardens, Dombivli East. We pick up and deliver free across pincode {SERVED_PINCODE}, which covers the {areas} post office areas. Standard orders come back in about {t.standardHours} hours, and express in {t.expressHours}.</p>
        <p>Book a slot in the PEZVO app or at <a href={APP_URL}>app.pezvo.in</a>, hand over your bag at the door, and pay by cash or UPI once the items are counted and priced. If you’d rather talk to someone, call <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>.</p>
        <h3>What we clean</h3>
        <ul>{CARE_SERVICES.map(s => { const from = cheapest(services, s.catalogue); return <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link>{from ? ` from ₹${from}` : ""}</li>; })}</ul>
        <h3>Looking for a dhobi or an istri wala?</h3>
        <p>Most people in Dombivli grew up with a dhobi for washing and a press wala for istri. PEZVO covers the same ground with a fixed rate card: <Link href="/services/steam-ironing">steam press</Link> for clothes that are already washed, and <Link href="/services/dry-cleaning">dry cleaning</Link> for pieces that need cleaning. There’s no per-kilo wash and fold; every item is priced on its own, so the bill matches the list.</p>
      </div>
    </div></section>
    <section className="pz-section local-band" id="prices"><div className="pz-container">
      <div className="refresh-heading"><div><p className="pz-eyebrow">PRICES IN DOMBIVLI EAST</p><h2>Popular items</h2></div><p>{live ? "Current listed rates" : "Indicative catalogue rates"}, the same as our <Link href="/pricing">full price list</Link>. The final price is confirmed after we check each piece.</p></div>
      <div className="local-rate-grid">
        <RateTable services={services} service="Dry Clean" caption="Dry cleaning" only={n => POPULAR.has(n)}/>
        <RateTable services={services} service="Steam Press" caption="Steam press (istri)" only={n => POPULAR.has(n)}/>
      </div>
      {r.welcomeAmount > 0 && <p className="pz-note">New in the app? You get ₹{r.welcomeAmount} Pezvo Cash, usable up to ₹{r.walletMax} per order. See <Link href="/offers">offers</Link>.</p>}
    </div></section>
    <section className="pz-section"><div className="pz-container local-copy">
      <h2>How a pickup works in {SERVED_PINCODE}</h2>
      <ol style={{ paddingLeft: 20, fontSize: 16, lineHeight: 1.9, color: "#4f6366", marginBottom: 18 }}>
        <li>Choose your services and a pickup slot in the app. Slots shown are the ones open for your address.</li>
        <li>We collect from your door, count the items and confirm the price.</li>
        <li>Your clothes are cleaned or pressed, checked and packed.</li>
        <li>We deliver back to your door, in about {t.standardHours} hours or {t.expressHours} with express.</li>
      </ol>
      <p>Live outside {SERVED_PINCODE}? Read <Link href="/laundry/kalyan-dombivli-west">laundry in Kalyan and Dombivli West</Link>.</p>
    </div></section>
    <LocalFaqs faqs={faqs} heading="Laundry in Dombivli East, answered"/>
    <section className="pz-section" style={{ paddingTop: 0 }}><div className="pz-container"><AreaLinks current={PATH}/><p className="local-updated">Last updated {new Date(LOCAL_CONTENT_UPDATED).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p></div></section>
    <RefreshClosing/>
  </>;
}

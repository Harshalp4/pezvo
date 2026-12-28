import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { RefreshClosing } from "@/components/pezvo/RefreshSections";
import { AreaLinks, BookActions, Breadcrumb, LocalFacts, LocalFaqs } from "@/components/local/LocalBits";
import { getRewards } from "@/lib/offers";
import { pageMetadata } from "@/lib/seo";
import { APP_URL, site, whatsappLink } from "@/lib/site";
import { LOCAL_CONTENT_UPDATED, SERVED_PINCODE, getTurnaround } from "@/lib/local-seo";

export const revalidate = 3600;
const PATH = "/laundry/dombivli-east/pickup-delivery";
export const metadata = pageMetadata(
  "Laundry Pickup & Delivery App in Dombivli East",
  "Online laundry and doorstep dry cleaning in Dombivli East 421204. Book free pickup in the PEZVO app; delivery in 48 hours, or 24-hour express when you need it.",
  PATH,
);

export default async function PickupDelivery() {
  const [t, r] = await Promise.all([getTurnaround(), getRewards()]);
  const faqs = [
    { q: "Do you offer same-day laundry?", a: `Not as a standard service. The fastest option is express, which comes back in about ${t.expressHours} hours. Choose it in the app at checkout; the extra charge is shown before you confirm.` },
    { q: "Is there a 24-hour laundry in Dombivli East?", a: `PEZVO's express delivery returns orders in about ${t.expressHours} hours across pincode ${SERVED_PINCODE}. The store itself is open ${site.hours.display}, not round the clock.` },
    { q: "Can I book laundry online without the app?", a: "Yes. app.pezvo.in works in any phone or computer browser, with the same services, slots and prices as the Android and iPhone apps." },
    { q: "Is doorstep dry cleaning more expensive than visiting the store?", a: `No. Pickup and delivery are free within ${SERVED_PINCODE}, and the per-piece rates are the same whether you book a pickup or walk in.` },
    { q: "Can I track my order?", a: "Yes. The app shows your order status from pickup to delivery, and the team can be reached on call or WhatsApp with your order reference." },
  ];
  return <>
    <Breadcrumb items={[{ name: "Home", path: "/" }, { name: "Laundry in Dombivli East", path: "/laundry/dombivli-east" }, { name: "Pickup & delivery", path: PATH }]}/>
    <PageHeader kicker={`ONLINE LAUNDRY · ${SERVED_PINCODE}`} lead="Laundry pickup & delivery," accent="booked in a minute." image="/media/pezvo-delivery-droplet.webp"
      sub={`Book online, we collect from your door anywhere in pincode ${SERVED_PINCODE}, and your clothes come back in about ${t.standardHours} hours. Need it sooner? Express returns in ${t.expressHours}.`}>
      <BookActions/>
    </PageHeader>
    <section className="pz-section"><div className="pz-container">
      <LocalFacts t={t}/>
      <div className="local-copy" style={{ marginTop: 48 }}>
        <h2>Three ways to book</h2>
        <ul>
          <li><strong>The PEZVO app</strong> on <a href={site.playStore} target="_blank" rel="noopener noreferrer">Google Play</a> or the <a href={site.appStore} target="_blank" rel="noopener noreferrer">App Store</a>. Save your address once and rebook in a few taps.</li>
          <li><strong>The web app</strong> at <a href={APP_URL}>app.pezvo.in</a>, if you’d rather not install anything.</li>
          <li><strong>A call or WhatsApp</strong> on <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a> or <a href={whatsappLink("Hi PEZVO, I'd like to book a laundry pickup in Dombivli East.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>, and the team books it for you.</li>
        </ul>
        <h2 style={{ marginTop: 40 }}>Standard or express?</h2>
        <table className="local-rates">
          <caption>Delivery options</caption>
          <thead><tr><th scope="col">Option</th><th scope="col">Back in about</th></tr></thead>
          <tbody>
            <tr><td>Standard</td><td>{t.standardHours} hours</td></tr>
            <tr><td>Express (extra charge shown in the app)</td><td>{t.expressHours} hours</td></tr>
            <tr><td>Some specialty pieces</td><td>up to {t.specialtyHours} hours</td></tr>
          </tbody>
        </table>
        <h3>Before the pickup</h3>
        <ul>
          <li>Empty pockets and keep care labels attached.</li>
          <li>Point out stains, loose buttons or embellishments when you hand over the bag.</li>
          <li>Mention any deadline, such as a function or a trip, so the team can plan.</li>
        </ul>
        <h3>Paying and rewards</h3>
        <p>You pay after pickup, once items are counted and priced, by cash or UPI. Rewards go into one rupee balance in the app, Pezvo Cash: ₹{r.welcomeAmount} when you join (valid {r.welcomeDays} days, up to ₹{r.walletMax} per order), up to {r.cashbackPercent}% cashback on delivered orders and ₹{r.referralAmount} for each friend you refer. Details on the <Link href="/offers">offers page</Link>.</p>
      </div>
    </div></section>
    <LocalFaqs faqs={faqs} heading="Pickup, delivery and the app"/>
    <section className="pz-section" style={{ paddingTop: 0 }}><div className="pz-container"><AreaLinks current={PATH}/><p className="local-updated">Last updated {new Date(LOCAL_CONTENT_UPDATED).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p></div></section>
    <RefreshClosing/>
  </>;
}

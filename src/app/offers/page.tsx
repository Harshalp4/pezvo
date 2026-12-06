import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import { Closing } from "@/components/pezvo/Sections";
import RewardsSection from "@/components/offers/RewardsSection";
import "@/components/offers/offers.css";
import { APP_URL, getLiveOffers, getRewards, offerBadge, offerTerms, ordinal } from "@/lib/offers";

export const revalidate = 600;
export const metadata: Metadata = {
  title: "Offers & rewards",
  description: "₹300 welcome wallet, every 6th order free, coins on every order and this week's PEZVO coupon. How each offer works, in plain words.",
  alternates: { canonical: "/offers" },
};

export default async function Offers() {
  const [offers, r] = await Promise.all([getLiveOffers(), getRewards()]);
  const rules: [string, string][] = [
    ["One offer per order", `Each order takes one offer: a coupon, your wallet money or the student discount. You choose at checkout.`],
    ["Coupon or wallet", `When a coupon is on the order, your wallet money stays for the next one.`],
    ["Wallet limit", `Up to ${r.walletPercent}% of an order${r.walletMax > 0 ? `, never more than ₹${r.walletMax}` : ""}, so the ₹${r.welcomeAmount} lasts several orders. Welcome money is valid for ${r.welcomeDays} days.`],
    ["Coins add to anything", `${r.coinsPerRupee} coins = ₹1, up to ${r.coinMaxPercent}% of a bill. You earn ${r.coinEarnPercent}% of what you pay, after delivery.`],
    ["Minimum order", `A coupon's minimum is checked on your items total, before any discount.`],
    ["Free order", `${r.ordersNeeded} delivered orders of ₹${r.stampMin}+ within ${r.windowDays} days earn the ${ordinal(r.ordersNeeded + 1)} free, up to ₹${r.freeOrderCap}. Stamps older than ${r.windowDays} days drop off one at a time.`],
  ];
  return <>
    <PageHeader kicker="OFFERS & REWARDS" lead="Good care." accent="Even better value." sub="Everything you can save with PEZVO, and how each offer works." />
    <section className="pz-section">
      <div className="pz-container">
        <p className="pz-eyebrow">RUNNING NOW</p>
        {offers.length > 0 ? (
          <div className="pz-live-offers">
            {offers.map(o => (
              <div className="pz-live-offer" key={o.id}>
                <strong>{offerBadge(o) ?? o.text}</strong>
                <span>{o.text}</span>
                <span className="pz-offer-code" style={{ alignSelf: "flex-start" }}>{o.code}</span>
                {offerTerms(o) && <span>{offerTerms(o)}</span>}
              </div>
            ))}
          </div>
        ) : (
          <p>No coupon is running this week. Your welcome wallet, coins and the free {ordinal(r.ordersNeeded + 1)} order always apply.</p>
        )}
        <p className="pz-note">Apply a code at checkout in the Pezvo app or at <a href={APP_URL}>app.pezvo.in</a>. Each code works once per customer unless it says otherwise.</p>
      </div>
    </section>
    <RewardsSection />
    <section className="pz-section">
      <div className="pz-container">
        <p className="pz-eyebrow">THE SMALL PRINT, MADE SIMPLE</p>
        <h2>How offers work.</h2>
        <div className="pz-rules">
          {rules.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}
        </div>
      </div>
    </section>
    <Closing />
  </>;
}

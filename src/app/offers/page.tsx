import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/seo";
import OffersHero from "@/components/offers/OffersHero";
import { Closing } from "@/components/pezvo/Sections";
import RewardsSection from "@/components/offers/RewardsSection";
import LoyaltySection from "@/components/offers/LoyaltySection";
import HowItFits from "@/components/offers/HowItFits";
import "@/components/offers/offers.css";
import { getLiveOffers, getRewards } from "@/lib/offers";

export const revalidate = 600;
export const metadata: Metadata = {
  title: "Laundry Offers & Pezvo Cash Rewards in Rupees",
  description: "PEZVO rewards, all in rupees: ₹300 welcome Pezvo Cash, every 6th order free, cashback, Refer & Earn and this week's coupon. How each offer works, plainly.",
  alternates: { canonical: canonicalUrl("/offers") },
};

export default async function Offers() {
  const [offers, r] = await Promise.all([getLiveOffers(), getRewards()]);
  const rules: [string, string][] = [
    ["One offer per order", `Each order takes one offer: a coupon, your Pezvo Cash or the student discount. You choose at checkout.`],
    ["Coupon or Pezvo Cash", `When a coupon is on the order, your Pezvo Cash stays for the next one.`],
    ["Pezvo Cash limit", `Pezvo Cash is money in rupees, in one balance in the app.${r.walletMax > 0 ? ` You can use up to ₹${r.walletMax} of it on each order, so the ₹${r.welcomeAmount} welcome money lasts several orders.` : ""} Welcome money is valid for ${r.welcomeDays} days.`],
    ["Every reward is in rupees", `Cashback, Refer & Earn, scratch cards, the daily streak and in-app games all add Pezvo Cash to your balance. No points to convert.`],
    ["Minimum order", `A coupon's minimum is checked on your items total, before any discount.`],
  ];
  return <>
    <OffersHero offers={offers} r={r} />
    <RewardsSection showWeekOffer={false} />
    <LoyaltySection r={r} />
    <HowItFits r={r} />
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

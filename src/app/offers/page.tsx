import type { Metadata } from "next";
import OffersHero from "@/components/offers/OffersHero";
import { Closing } from "@/components/pezvo/Sections";
import RewardsSection from "@/components/offers/RewardsSection";
import LoyaltySection from "@/components/offers/LoyaltySection";
import HowItFits from "@/components/offers/HowItFits";
import "@/components/offers/offers.css";
import { getLiveOffers, getRewards } from "@/lib/offers";

export const revalidate = 600;
export const metadata: Metadata = {
  title: "Offers & rewards",
  description: "PEZVO loyalty: every 6th order free, ₹300 welcome wallet, coins on every order and this week's coupon. How each offer works, in plain words.",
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

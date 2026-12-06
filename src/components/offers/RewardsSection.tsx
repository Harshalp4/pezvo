import "./offers.css";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { APP_URL, getLiveOffers, getRewards, offerTerms, ordinal } from "@/lib/offers";

/** The three always-on rewards, with numbers from the admin settings. */
export default async function RewardsSection({ showWeekOffer = true }: { showWeekOffer?: boolean } = {}) {
  const [r, offers] = await Promise.all([getRewards(), getLiveOffers()]);
  const offer = offers[0];
  return (
    <section className="pz-section pz-rewards" id="rewards">
      <div className="pz-container">
        <p className="pz-eyebrow">REWARDS THAT ADD UP</p>
        <h2>Fresh clothes.<br /><em>Smaller bills.</em></h2>
        {showWeekOffer && offer && (
          <div className="pz-week-offer" role="region" aria-label="This week's offer">
            <span>This week: {offer.text}{offerTerms(offer) ? ` · ${offerTerms(offer)}` : ""}</span>
            <span className="pz-offer-code">{offer.code}</span>
            <a href={APP_URL}>Book with this code</a>
          </div>
        )}
        <div className="pz-reward-grid">
          {r.welcomeAmount > 0 && (
            <div className="pz-reward">
              <span className="pz-reward-num">₹{r.welcomeAmount}</span>
              <h3>In your wallet when you join</h3>
              <p>
                Use it across your first orders: up to {r.walletPercent}% of each order
                {r.walletMax > 0 ? `, never more than ₹${r.walletMax}` : ""}.
              </p>
              <small>Valid {r.welcomeDays} days · added automatically, no code needed</small>
            </div>
          )}
          {r.freeOrderEnabled && r.freeOrderCap > 0 && (
            <div className="pz-reward">
              <div className="pz-stamps" aria-hidden="true">
                {Array.from({ length: r.ordersNeeded }, (_, i) => <i key={i} className={i < 3 ? "" : "off"} />)}
                <i className="gift" />
              </div>
              <h3>Every {ordinal(r.ordersNeeded + 1)} order free</h3>
              <p>
                Place {r.ordersNeeded} orders of ₹{r.stampMin}+ within {r.windowDays} days and the next one is on us, up to ₹{r.freeOrderCap}.
              </p>
              <small>Track your stamps in the Pezvo app · <Link href="/offers#free-order">How it works</Link></small>
            </div>
          )}
          <div className="pz-reward">
            <span className="pz-reward-num">{r.coinEarnPercent}%</span>
            <h3>Back as coins on every order</h3>
            <p>
              {r.coinsPerRupee} coins = ₹1. Use them on any order, up to {r.coinMaxPercent}% of the bill, even with a coupon.
            </p>
            <small>Students get {r.studentPercent}% off, too</small>
          </div>
        </div>
        <div className="pz-rewards-foot">
          <span>One offer per order: a coupon, the wallet or the student discount. Coins add to any of them.</span>
          <span style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "center" }}>
            <Link className="pz-text-link" href="/offers">How offers work <ArrowUpRight size={17} /></Link>
            <a className="pz-button" href={APP_URL}>Book now <ArrowUpRight size={17} /></a>
          </span>
        </div>
      </div>
    </section>
  );
}

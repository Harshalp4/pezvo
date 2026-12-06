import "./offers.css";
import { ordinal, type Rewards } from "@/lib/offers";

/** Every reward, how it's earned, and whether it combines with a coupon. */
export default function HowItFits({ r }: { r: Rewards }) {
  const rows: [string, string, string, boolean][] = [
    ["Coins", `${r.coinEarnPercent}% of what you pay · use up to ${r.coinMaxPercent}% of a bill`, "Yes", true],
    [`Welcome wallet ₹${r.welcomeAmount}`, `When you join · up to ₹${r.walletMax} an order, ${r.welcomeDays} days`, "No", false],
    [`Free ${ordinal(r.ordersNeeded + 1)} order`, `${r.ordersNeeded} orders of ₹${r.stampMin}+ in ${r.windowDays} days`, "It is the coupon", false],
    ["This week's code", "Shown on this page and in the app", "One at a time", false],
    [`Student ${r.studentPercent}%`, "Verified students", "A coupon replaces it", false],
    ["Wardrobe passport", "Try 5 different services · one ₹300 coupon", "It is the coupon", false],
  ];
  return (
    <section className="pz-section pz-fits">
      <div className="pz-container">
        <p className="pz-eyebrow">HOW EVERYTHING FITS</p>
        <h2>One offer per order.<br /><em>Coins on top.</em></h2>
        <div className="pz-fit-table" role="table" aria-label="How rewards combine">
          <div className="pz-fit-row head" role="row"><span role="columnheader">Reward</span><span role="columnheader">How you get it</span><span role="columnheader">With a coupon?</span></div>
          {rows.map(([a, b, c, ok]) => (
            <div className="pz-fit-row" role="row" key={a}>
              <span role="cell"><b>{a}</b></span>
              <span role="cell">{b}</span>
              <span role="cell" className={ok ? "yes" : "no"}>{c}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import "./offers.css";
import { ordinal, type Rewards } from "@/lib/offers";

/** Every reward, how it's earned, and whether it combines with a coupon. */
export default function HowItFits({ r }: { r: Rewards }) {
  const rows = ([
    [`Welcome Pezvo Cash ₹${r.welcomeAmount}`, `When you join · up to ₹${r.walletMax} an order, ${r.welcomeDays} days`, "No", false],
    [`Cashback up to ${r.cashbackPercent}%`, "On delivered orders · added as Pezvo Cash", "Earned on any order", true],
    [`Refer & Earn ₹${r.referralAmount}`, `When a friend you refer gets their first order of ₹${r.referralMinOrder}+ delivered · added as Pezvo Cash`, "Earned on any order", true],
    [`Free ${ordinal(r.ordersNeeded + 1)} order`, `${r.ordersNeeded} orders of ₹${r.stampMin}+ in ${r.windowDays} days`, "It is the coupon", false],
    ["This week's code", "Shown on this page and in the app", "One at a time", false],
    [`Student ${r.studentPercent}%`, "Verified students", "A coupon replaces it", false],
    ["Wardrobe passport", "Try 5 different services · one ₹300 coupon", "It is the coupon", false],
  ] as [string, string, string, boolean][]).filter(([a]) =>
    !(a.startsWith("Cashback") && r.cashbackPercent <= 0) && !(a.startsWith("Refer") && r.referralAmount <= 0));
  return (
    <section className="pz-section pz-fits">
      <div className="pz-container">
        <p className="pz-eyebrow">HOW EVERYTHING FITS</p>
        <h2>One offer per order.<br /><em>Every reward in rupees.</em></h2>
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

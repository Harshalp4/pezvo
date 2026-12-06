import "./offers.css";
import { APP_URL, ordinal, type Rewards } from "@/lib/offers";

/**
 * The loyalty stamp card in full: the punch card, one sample customer's
 * window, and the rules. Mirrors the server (RewardsService) and the app's
 * stamp card; every number comes from the admin settings.
 */
export default function LoyaltySection({ r }: { r: Rewards }) {
  if (!r.freeOrderEnabled || r.freeOrderCap <= 0) return null;
  const n = r.ordersNeeded;
  const nth = ordinal(n + 1);
  // Sample customer: Dry Clean at ₹79 a piece.
  const amounts = [395, 395, 316, 474, 395, 553, 474, 395, 316, 474];
  const days = (i: number) => Math.max(1, Math.round(((i + 1) * (r.windowDays - 12)) / (n + 1)));
  const freeBill = 474;
  const freeOff = Math.min(r.freeOrderCap, freeBill);
  const journey = [
    { d: "Day 1", a: Math.max(79, Math.floor((r.stampMin - 1) / 79) * 79), s: `No stamp · under ₹${r.stampMin}`, c: "no" },
    ...Array.from({ length: n }, (_, i) => ({
      d: `Day ${days(i)}`, a: amounts[i % amounts.length],
      s: i === n - 1 ? `Stamp ${i + 1} · free order earned` : `Stamp ${i + 1}`, c: "st",
    })),
    { d: `Day ${days(n) + 4}`, a: freeBill, s: `Free order · pays ₹${freeBill - freeOff}`, c: "free" },
  ];
  const rules: [string, string][] = [
    ["What earns a stamp", `A delivered order with an items total of ₹${r.stampMin} or more, before discounts. Orders paid partly with the wallet, coins or a coupon still count.`],
    ["What doesn't", `Orders under ₹${r.stampMin}, cancelled orders, and the free order itself.`],
    ["The reward", `On the ${ordinal(n)} stamp you get a free order worth up to ₹${r.freeOrderCap}, ready in your coupons. Then your card starts again.`],
    [`${r.windowDays}-day window`, `Each stamp lasts ${r.windowDays} days from delivery. Old stamps drop off one at a time, so a quiet month never wipes the whole card.`],
    ["One offer per order", "The free order is that order's offer: no wallet money or other coupon on the same order. Coins still work."],
    ["You choose when", `It's never applied automatically. Tap USE on the stamp card in the app when you want it. On a smaller bill it covers the whole bill.`],
  ];
  return (
    <section className="pz-section pz-loyalty" id="free-order">
      <div className="pz-container">
        <div className="pz-loyalty-head">
          <div>
            <p className="pz-eyebrow">LOYALTY STAMP CARD</p>
            <h2>Every {nth} order.<br /><em>On us.</em></h2>
            <p className="pz-loyalty-lead">
              Place {n} orders of ₹{r.stampMin} or more within {r.windowDays} days and your {nth} order is free, up to ₹{r.freeOrderCap}.
              It runs alongside your coins and your welcome wallet.
            </p>
            <a className="pz-button" href={APP_URL}>Start your card</a>
          </div>
          <div className="pz-punch" aria-label={`Stamp card example: 3 of ${n} stamps`}>
            <h3>Every {nth} order free</h3>
            <p>{n - 3} more orders of ₹{r.stampMin}+ for a free order · first stamp lasts 41 more days</p>
            <div className="pz-holes" style={{ gridTemplateColumns: `repeat(${n + 1},minmax(0,1fr))` }}>
              {Array.from({ length: n }, (_, i) => <span key={i} className={i < 3 ? "on" : ""}>{i < 3 ? "✓" : i + 1}</span>)}
              <span className="gift">FREE<br />₹{r.freeOrderCap}</span>
            </div>
            <small>What you see on Home and Rewards in the app</small>
          </div>
        </div>

        <h3 className="pz-loyalty-sub">A sample customer&apos;s {r.windowDays} days</h3>
        <div className="pz-journey">
          {journey.map((o, i) => (
            <div className={`pz-ord ${o.c}`} key={i}>
              <span className="d">{o.d}</span>
              <span className="a">₹{o.a}</span>
              <span className="s">{o.s}</span>
            </div>
          ))}
        </div>
        <p className="pz-note">Example with Dry Clean at ₹79 a piece.</p>

        <div className="pz-rules" style={{ marginTop: 34 }}>
          {rules.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}
        </div>
      </div>
    </section>
  );
}

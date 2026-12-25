import "./offers.css";
import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { APP_URL, getLiveOffers, getRewards, ordinal } from "@/lib/offers";
import { OfferTicket } from "./AppOffer";

/** The always-on rewards, all in rupees (Pezvo Cash), with numbers from the admin settings. */
export default async function RewardsSection({ showWeekOffer = true }: { showWeekOffer?: boolean } = {}) {
  const [r, offers] = await Promise.all([getRewards(), getLiveOffers()]);
  const offer = offers[0];
  return (
    <section className="pz-section pz-rewards" id="rewards">
      <div className="pz-container">
        <div className="pz-rewards-head">
          <div>
            <p className="pz-eyebrow">REWARDS THAT ADD UP</p>
            <h2>Fresh clothes.<br /><em>Smaller bills.</em></h2>
          </div>
          {showWeekOffer && offer && <OfferTicket offer={offer} />}
        </div>
        <div className={`pz-reward-grid${r.studentPercent > 0 ? " four" : ""}`}>
          {r.welcomeAmount > 0 && (
            <div className="pz-reward">
              <span className="pz-reward-num">₹{r.welcomeAmount}</span>
              <h3>Pezvo Cash when you join</h3>
              <p>
                Use it across your first orders{r.walletMax > 0 ? `: up to ₹${r.walletMax} on each order` : ""}.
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
          {r.referralAmount > 0 && (
            <div className="pz-reward">
              <span className="pz-reward-num">₹{r.referralAmount}</span>
              <h3>For every friend you refer</h3>
              <p>
                Share your code. Your friend gets the ₹{r.welcomeAmount} welcome money, and you get ₹{r.referralAmount} Pezvo Cash once their first order of ₹{r.referralMinOrder}+ is delivered.
              </p>
              <small>Refer &amp; Earn in the Pezvo app</small>
            </div>
          )}
          {r.studentPercent > 0 && (
            <div className="pz-reward">
              <span className="pz-student-badge"><GraduationCap size={13} aria-hidden="true" /> STUDENT</span>
              <span className="pz-reward-num">{r.studentPercent}%</span>
              <h3>Off every order for students</h3>
              <p>Verify your college ID once in the app and the discount applies to every order. It counts as that order&apos;s offer.</p>
              <small><a className="pz-student-link" href={APP_URL}>Verify in the app</a></small>
            </div>
          )}
        </div>
        <div className="pz-rewards-foot">
          <span>{r.cashbackPercent > 0 ? `Plus up to ${r.cashbackPercent}% back as Pezvo Cash on delivered orders. ` : ""}One offer per order: a coupon, your Pezvo Cash or the student discount.</span>
          <span style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "center" }}>
            <Link className="pz-text-link" href="/offers">How offers work <ArrowUpRight size={17} /></Link>
            <a className="pz-button" href={APP_URL}>Book now <ArrowUpRight size={17} /></a>
          </span>
        </div>
      </div>
    </section>
  );
}

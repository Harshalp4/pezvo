import "./offers.css";
import { ArrowUpRight, Gift, GraduationCap, Users, Wallet } from "lucide-react";
import { APP_URL, ordinal, offerTerms, type LiveOffer, type Rewards } from "@/lib/offers";

function headline(o: LiveOffer): string | null {
  if (o.discountValue == null) return null;
  if (o.discountType === "percent") return `${o.discountValue}% OFF`;
  if (o.discountType === "flat") return `₹${o.discountValue} OFF`;
  return null;
}

/**
 * Offers page opener: the headline and the three always-on rewards on the
 * left, this week's coupon as a ticket (with the stamp card behind it) on the
 * right. Falls back to the welcome Pezvo Cash when no coupon is running.
 */
export default function OffersHero({ offers, r }: { offers: LiveOffer[]; r: Rewards }) {
  const offer = offers[0];
  const nth = ordinal(r.ordersNeeded + 1);
  const free = r.freeOrderEnabled && r.freeOrderCap > 0;
  const chips = [
    r.welcomeAmount > 0 && { icon: Wallet, big: `₹${r.welcomeAmount}`, small: "welcome Pezvo Cash" },
    free && { icon: Gift, big: `Every ${nth}`, small: "order free" },
    r.referralAmount > 0 && { icon: Users, big: `₹${r.referralAmount}`, small: "per friend referred" },
    r.studentPercent > 0 && { icon: GraduationCap, big: `${r.studentPercent}% off`, small: "for students" },
  ].filter(Boolean) as { icon: typeof Wallet; big: string; small: string }[];
  const more = offers.slice(1);

  return (
    <section className="pz-offers-hero">
      <div className="pz-container pz-offers-hero-grid">
        <div>
          <p className="pz-eyebrow">OFFERS &amp; REWARDS</p>
          <h1>Good care.<br /><em>Even better value.</em></h1>
          <p className="pz-page-lede">
            Pezvo Cash when you join, a free order for regulars, money for every friend you refer, cashback on every order and a student discount. Every reward is in rupees.
            Here is everything you can save with PEZVO, and how each offer works.
          </p>
          <ul className="pz-hero-chips">
            {chips.map(({ icon: Icon, big, small }) => (
              <li key={small}><Icon size={20} aria-hidden="true" /><span><b>{big}</b>{small}</span></li>
            ))}
          </ul>
          <div className="pz-offers-hero-cta">
            <a className="pz-button" href={APP_URL}>{offer ? `Book with ${offer.code}` : "Book a pickup"} <ArrowUpRight size={17} /></a>
            {free && <a className="pz-text-link" href="#free-order">How the free order works</a>}
          </div>
        </div>

        <div className="pz-hero-visual" aria-hidden={!offer}>
          {free && (
            <div className="pz-mini-card">
              <b>Every {nth} order free</b>
              <span>3 of {r.ordersNeeded} stamps</span>
              <div>
                {Array.from({ length: r.ordersNeeded }, (_, i) => <i key={i} className={i < 3 ? "on" : ""} />)}
                <i className="gift" />
              </div>
            </div>
          )}
          {offer ? (
            <div className="pz-ticket" role="group" aria-label={`This week's coupon ${offer.code}: ${offer.text}`}>
              <span className="pz-ticket-kicker">THIS WEEK&apos;S CODE</span>
              <strong>{headline(offer) ?? offer.text}</strong>
              <p>{offer.text}{offer.maxDiscountAmount && offer.discountType === "percent" ? ` · up to ₹${offer.maxDiscountAmount}` : ""}</p>
              <div className="pz-ticket-cut" />
              <div className="pz-ticket-foot">
                <span className="pz-ticket-code">{offer.code}</span>
                {offerTerms(offer) && <small>{offerTerms(offer)}</small>}
              </div>
            </div>
          ) : (
            <div className="pz-ticket">
              <span className="pz-ticket-kicker">WHEN YOU JOIN</span>
              <strong>₹{r.welcomeAmount}</strong>
              <p>Pezvo Cash in the app, no code needed</p>
              <div className="pz-ticket-cut" />
              <div className="pz-ticket-foot"><small>{r.walletMax > 0 ? `Up to ₹${r.walletMax} on each order · ` : ""}valid {r.welcomeDays} days</small></div>
            </div>
          )}
        </div>
      </div>

      {more.length > 0 && (
        <div className="pz-container pz-more-codes">
          <span>Also running:</span>
          {more.map(o => (
            <span key={o.id} className="pz-more-code">
              <span className="pz-offer-code">{o.code}</span> {o.text}{offerTerms(o) ? ` · ${offerTerms(o)}` : ""}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}

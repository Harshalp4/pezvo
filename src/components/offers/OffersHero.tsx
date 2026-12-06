import "./offers.css";
import { ArrowUpRight, Coins, Gift, Wallet } from "lucide-react";
import { APP_URL, ordinal, offerTerms, type LiveOffer, type Rewards } from "@/lib/offers";
import { OfferTicket, StampCard } from "./AppOffer";

/**
 * Offers page opener: the headline and the three always-on rewards on the
 * left, this week's coupon as a ticket (with the stamp card behind it) on the
 * right. Falls back to the welcome wallet when no coupon is running.
 */
export default function OffersHero({ offers, r }: { offers: LiveOffer[]; r: Rewards }) {
  const offer = offers[0];
  const nth = ordinal(r.ordersNeeded + 1);
  const free = r.freeOrderEnabled && r.freeOrderCap > 0;
  const chips = [
    r.welcomeAmount > 0 && { icon: Wallet, big: `₹${r.welcomeAmount}`, small: "welcome wallet" },
    free && { icon: Gift, big: `Every ${nth}`, small: "order free" },
    { icon: Coins, big: `${r.coinEarnPercent}%`, small: "back as coins" },
  ].filter(Boolean) as { icon: typeof Wallet; big: string; small: string }[];
  const more = offers.slice(1);

  return (
    <section className="pz-offers-hero">
      <div className="pz-container pz-offers-hero-grid">
        <div>
          <p className="pz-eyebrow">OFFERS &amp; REWARDS</p>
          <h1>Good care.<br /><em>Even better value.</em></h1>
          <p className="pz-page-lede">
            Money in your wallet when you join, a free order for regulars, and coins back on every bill.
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

        <div className="pz-hero-visual">
          <div className="ao-stack">
            <span className="ao-stack-caption">As you see it in the Pezvo app</span>
            {offer ? <OfferTicket offer={offer} /> : (
              <div className="ao-stamp-card"><b>₹{r.welcomeAmount} in your wallet</b><span>Added when you join · up to {r.walletPercent}% of each order · valid {r.welcomeDays} days</span></div>
            )}
            <StampCard r={r} note="Your stamp card on Home and Rewards" />
          </div>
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

import "./app-offer.css";
import Link from "next/link";
import { ArrowRight, Check, Gift, GraduationCap } from "lucide-react";
import { APP_URL, offerTerms, ordinal, type LiveOffer, type Rewards } from "@/lib/offers";

/*
 * Web copies of the customer app's offer widgets, same colours and shapes:
 *  OfferTicket  ← customer_app/.../offers/presentation/widgets/offer_ticket.dart
 *  OfferRibbon  ← offer_ribbon_bar.dart (single ribbon, gold / teal / cream)
 *  StampCard    ← rewards/presentation/widgets/free_order_card.dart
 * Data is the same admin feed the app reads (GET /api/offer-ribbons).
 */

function title(o: LiveOffer): string {
  if (o.ticketTitle) return o.ticketTitle;
  if (o.discountType === "percent" && o.discountValue != null) return `${o.discountValue}% OFF`;
  if (o.discountType === "flat" && o.discountValue != null) return `₹${o.discountValue} OFF`;
  return o.text;
}

function subtitle(o: LiveOffer): string {
  return o.ticketSubtitle ?? o.text;
}

/** Gold ticket with a dashed tear line and the code stub, as on app Home. */
export function OfferTicket({ offer, href = APP_URL }: { offer: LiveOffer; href?: string }) {
  const terms = offerTerms(offer);
  return (
    <div className="ao-ticket-wrap"><div className="ao-ticket" role="group" aria-label={`Offer ticket: ${title(offer)}. ${subtitle(offer)}. Code ${offer.code}.`}>
      <div className="ao-ticket-main">
        <strong>{title(offer)}</strong>
        <span>{subtitle(offer)}</span>
        {terms && <small>{terms}</small>}
      </div>
      <div className="ao-ticket-stub">
        <span className="ao-ticket-label">CODE</span>
        <b>{offer.code}</b>
        <a href={href} aria-label={`Claim ${offer.code} in the Pezvo app`}>CLAIM</a>
      </div>
    </div></div>
  );
}

/** Slim offer ribbon with gift icon and APPLY pill, as at the top of app screens. */
export function OfferRibbon({ offers, moreHref = "/offers" }: { offers: LiveOffer[]; moreHref?: string }) {
  const o = offers[0];
  if (!o) return null;
  const more = offers.length - 1;
  return (
    <div className={`ao-ribbon ao-${o.style}`}>
      <a className="ao-ribbon-main" href={APP_URL} aria-label={`Offer: ${o.text}. Code ${o.code}. Apply in the Pezvo app`}>
        <span className="ao-ribbon-icon" aria-hidden="true"><Gift size={15} /></span>
        <span className="ao-ribbon-text">{o.text}{offerTerms(o) ? ` · ${offerTerms(o)}` : ""} · <b>{o.code}</b></span>
        <span className="ao-pill">APPLY</span>
      </a>
      {more > 0 && <Link className="ao-ribbon-more" href={moreHref}>+{more} more</Link>}
    </div>
  );
}

/** The app's "Every 6th order free" stamp card (example: 3 stamps). */
export function StampCard({ r, count = 3, note }: { r: Rewards; count?: number; note?: string }) {
  if (!r.freeOrderEnabled || r.freeOrderCap <= 0) return null;
  const n = r.ordersNeeded;
  const left = n - count;
  return (
    <div className="ao-stamp-card" aria-label={`Every ${ordinal(n + 1)} order free. ${count} of ${n} stamps.`}>
      <b>Every {ordinal(n + 1)} order free</b>
      <span>{left} more order{left === 1 ? "" : "s"} of ₹{r.stampMin}+ for a free order</span>
      <div className="ao-stamps" aria-hidden="true">
        {Array.from({ length: n }, (_, i) => (
          <i key={i} className={i < count ? "on" : ""}>{i < count ? <Check size={17} strokeWidth={3} /> : i + 1}</i>
        ))}
        <i className="gift"><Gift size={18} /></i>
      </div>
      {note && <small>{note}</small>}
    </div>
  );
}

/**
 * Offers on the Home hero: this week's ticket and the student discount, on
 * the empty right side of the film (desktop), or one gold pill (phones).
 */
export function HeroOffers({ offers, r }: { offers: LiveOffer[]; r: Rewards }) {
  const o = offers[0];
  const student = r.studentPercent > 0;
  if (!o && !student) return null;
  return (
    <>
      <div className="pz-hero-offers">
        {o && <OfferTicket offer={o} />}
        {student && (
          <a className="pz-hero-student" href={APP_URL} aria-label={`Students: ${r.studentPercent}% off every order. Verify your college ID once in the Pezvo app`}>
            <span className="pz-student-badge"><GraduationCap size={13} aria-hidden="true" /> STUDENT</span>
            <span className="pz-hs-text"><b>{r.studentPercent}% off every order</b>Verify college ID once in the app</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        )}
        <Link className="pz-hero-offers-all" href="/offers">See all offers</Link>
      </div>
      <Link className="pz-hero-offer-pill" href="/offers">
        <Gift size={14} aria-hidden="true" />
        {o ? `${title(o)} · ${o.code}` : `Students ${r.studentPercent}% off`}
      </Link>
    </>
  );
}

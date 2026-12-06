import "./app-offer.css";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Gift } from "lucide-react";
import BrandDrop from "@/components/pezvo/BrandDrop";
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

/** The big number of an offer for the hero, e.g. "20%" or "₹100". */
function heroNumber(o: LiveOffer): { num: string; rest: string } {
  if (o.discountType === "percent" && o.discountValue != null) return { num: `${o.discountValue}%`, rest: "off" };
  if (o.discountType === "flat" && o.discountValue != null) return { num: `₹${o.discountValue}`, rest: "off" };
  return { num: title(o), rest: "" };
}

/**
 * Offers on the Home hero, styled like the film itself: frosted dark glass,
 * gold hairlines, the hero's serif italic and letter-spaced captions.
 * Desktop: a quiet panel on the right. Phones: one glass pill.
 */
export function HeroOffers({ offers, r }: { offers: LiveOffer[]; r: Rewards }) {
  const o = offers[0];
  const student = r.studentPercent > 0;
  if (!o && !student) return null;
  const n = o ? heroNumber(o) : null;
  const terms = o ? offerTerms(o) : "";
  return (
    <>
      <aside className="pz-hero-offers" aria-label="Offers">
        <p className="pz-ho-kicker"><BrandDrop /> OFFERS · THIS WEEK</p>
        {o && n && (
          <div className="pz-ho-main">
            <p className="pz-ho-big"><em>{n.num}</em> {n.rest}</p>
            <p className="pz-ho-sub">{o.ticketSubtitle ?? o.text}</p>
            <div className="pz-ho-code">
              <span className="pz-ho-chip">{o.code}</span>
              <a href={APP_URL} className="pz-ho-claim">Claim <ArrowUpRight size={14} /></a>
            </div>
            {terms && <p className="pz-ho-terms">{terms}</p>}
          </div>
        )}
        {student && (
          <a className="pz-ho-row" href={APP_URL} aria-label={`Students: ${r.studentPercent}% off every order. Verify your college ID once in the Pezvo app`}>
            <span className="pz-ho-label">STUDENTS</span>
            <span className="pz-ho-row-text"><em>{r.studentPercent}%</em> off every order</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
        <Link className="pz-ho-all" href="/offers">All offers &amp; rewards <ArrowRight size={13} /></Link>
      </aside>
      <Link className="pz-hero-offer-pill" href="/offers">
        <BrandDrop />
        {o ? <><em>{n!.num}</em>&nbsp;{n!.rest} · {o.code}</> : <>Students <em>{r.studentPercent}%</em>&nbsp;off</>}
      </Link>
    </>
  );
}

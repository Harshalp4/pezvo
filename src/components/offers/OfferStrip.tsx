import "./offers.css";
import { APP_URL, getLiveOffers, offerTerms } from "@/lib/offers";

/** This week's code from admin "Offer ribbons"; nothing when none is live. */
export default async function OfferStrip() {
  const [offer] = await getLiveOffers();
  if (!offer) return null;
  const terms = offerTerms(offer);
  return (
    <div className="pz-offer-strip" role="region" aria-label="Current offer">
      <span>{offer.text}{terms ? <> · <b>{terms}</b></> : null}</span>
      <span className="pz-offer-code">{offer.code}</span>
      <a href={APP_URL}>Book with this code</a>
    </div>
  );
}

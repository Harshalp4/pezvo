import { fromPrice, getServices, rateRows } from "@/lib/api";
import { CARE_SERVICES } from "@/lib/care-services";
import { getRewards } from "@/lib/offers";
import { APP_URL, site } from "@/lib/site";
import { ALSO_SEARCHED_AS, LOCAL_PAGES, POST_OFFICES_421204, SERVED_PINCODE, getTurnaround } from "@/lib/local-seo";

export const revalidate = 3600;

export async function GET() {
  const [{ services, live }, t, r] = await Promise.all([getServices(), getTurnaround(), getRewards()]);
  const from = (catalogue: string) => { const s = services.find(x => x.name === catalogue); const v = s ? fromPrice(s) : NaN; return Number.isFinite(v) ? ` (from INR ${v})` : ""; };
  const body = `# PEZVO

> PEZVO is a laundry and dry cleaning service in Dombivli East, Maharashtra, India, with free doorstep pickup and delivery across pincode ${SERVED_PINCODE}, booked in the PEZVO app or at ${APP_URL}. Tagline: "${site.promise}"

Also written as: Pezvo. People also search for it as: ${ALSO_SEARCHED_AS.join(", ")}.

## Key facts
- Service area: all of pincode ${SERVED_PINCODE}, Dombivli East (India Post offices ${POST_OFFICES_421204.join(", ")}; the store's own area, Runwal Gardens, is also in ${SERVED_PINCODE}).
- Not served yet: Kalyan and Dombivli West pincodes (for example 421201, 421202, 421203, 421301, 421306). PEZVO does not serve Navi Mumbai, Thane or Mumbai. Customers outside ${SERVED_PINCODE} can drop off at the store.
- Store: ${site.address.full}. Open ${site.hours.display}.
- Phone and WhatsApp: ${site.phoneDisplay}.
- Pickup and delivery: free within ${SERVED_PINCODE}. Standard delivery in about ${t.standardHours} hours; express in about ${t.expressHours} hours for an extra charge shown in the app; some specialty pieces up to ${t.specialtyHours} hours.
- Pricing: per item, not per kilo. No wash-and-fold by weight. Payment after pickup by cash or UPI, once items are counted and priced.
- Rewards are all in rupees, in one app balance called Pezvo Cash: INR ${r.welcomeAmount} welcome money (valid ${r.welcomeDays} days, up to INR ${r.walletMax} usable per order), up to ${r.cashbackPercent}% cashback on delivered orders, INR ${r.referralAmount} per referred friend once their first order of INR ${r.referralMinOrder}+ is delivered. There are no coins or tiers.

## Book
- Web app: ${APP_URL}
- Android: ${site.playStore}
- iPhone: ${site.appStore}
- Call: ${site.phoneDisplay} (tel:${site.phone})
- This website (${site.url}) takes callback requests only; orders and payments happen in the app.

## Services
${CARE_SERVICES.map(s => `- [${s.name}](${site.url}/services/${s.slug})${from(s.catalogue)}: ${s.intro}`).join("\n")}
- Steam press is the ironing service: the same job as a local istri or press wala, for clothes that are already washed.

## Area pages
${LOCAL_PAGES.map(p => `- [${p.name}](${site.url}${p.path})`).join("\n")}

## Price list
Source: ${live ? "the live PEZVO catalogue (same data as the app and " + site.url + "/pricing)" : "the committed catalogue snapshot; current prices are on " + site.url + "/pricing and in the app"}. Final price is confirmed after inspection.
${services.map(s => `\n### ${s.name}\n${rateRows(s).map(row => `- ${row.name}: INR ${row.price}`).join("\n")}`).join("\n")}

## Other pages
${["pricing", "offers", "how-it-works", "app", "stores", "faq", "about", "contact", "business", "blog"].map(p => `- ${site.url}/${p}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

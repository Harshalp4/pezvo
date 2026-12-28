import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { fromPrice, rateRows } from "@/lib/api";
import { APP_URL, site } from "@/lib/site";
import { CARE_SERVICES } from "@/lib/care-services";
import { LOCAL_PAGES, SERVED_PINCODE, mapsLink, type LocalFaq, type Turnaround } from "@/lib/local-seo";
import type { Service } from "@/lib/types";
import "./local.css";

/** Address, hours, phone and turnaround: the facts a "near me" searcher needs first. */
export function LocalFacts({ t }: { t: Turnaround }) {
  return <dl className="local-facts">
    <div><dt>Pickup area</dt><dd>All of pincode {SERVED_PINCODE}, Dombivli East</dd></div>
    <div><dt>Store</dt><dd>{site.address.full}<br/><a href={mapsLink} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></dd></div>
    <div><dt>Hours &amp; phone</dt><dd>{site.hours.display}<br/><a href={`tel:${site.phone}`}>{site.phoneDisplay}</a></dd></div>
    <div><dt>Turnaround</dt><dd>{t.standardHours} hours standard<br/>{t.expressHours}-hour express in the app</dd></div>
  </dl>;
}

type Row = { name: string; price: number };
const unit = (name: string) => /sqft/i.test(name) ? "sq ft" : /seat/i.test(name) ? "seat" : "piece";

/** A rate table built from the same catalogue as /pricing (live API, committed mirror as fallback). */
export function RateTable({ services, service, only, caption }: { services: Service[]; service: string; only?: (name: string) => boolean; caption?: string }) {
  const match = services.find(s => s.name === service);
  const rows: Row[] = match ? rateRows(match).filter(r => !only || only(r.name)) : [];
  if (!rows.length) return null;
  return <table className="local-rates">
    <caption>{caption ?? service}</caption>
    <thead><tr><th scope="col">Item</th><th scope="col">Price</th></tr></thead>
    <tbody>{rows.map(r => <tr key={r.name}><td>{r.name}</td><td>₹{r.price} / {unit(r.name)}</td></tr>)}</tbody>
  </table>;
}

export function cheapest(services: Service[], name: string): number | null {
  const s = services.find(x => x.name === name);
  if (!s) return null;
  const v = fromPrice(s);
  return Number.isFinite(v) ? v : null;
}

export function faqSchema(faqs: LocalFaq[]) {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
}

/** Visible FAQ plus matching FAQPage schema (the schema only ever mirrors what is on the page). */
export function LocalFaqs({ faqs, heading = "Questions from Dombivli East" }: { faqs: LocalFaq[]; heading?: string }) {
  return <section className="pz-section"><div className="pz-container refresh-faq-grid">
    <JsonLd data={faqSchema(faqs)}/>
    <div><p className="pz-eyebrow">LOCAL QUESTIONS</p><h2>{heading}</h2><Link href="/faq" className="pz-text-link">All questions &amp; answers</Link></div>
    <div className="pz-faq">{faqs.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
  </div></section>;
}

/** Internal links between the local pages and the service pages. */
export function AreaLinks({ current, title = "Related pages" }: { current?: string; title?: string }) {
  const links: { href: string; label: string }[] = [
    ...LOCAL_PAGES.map(p => ({ href: p.path, label: p.name })),
    ...CARE_SERVICES.map(s => ({ href: `/services/${s.slug}`, label: s.name })),
    { href: "/pricing", label: "Full price list" },
  ].filter(l => l.href !== current);
  return <nav aria-label={title}><h2 className="local-related-title">{title}</h2><ul className="local-links">{links.map(l => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul></nav>;
}

export function BookActions() {
  return <div className="refresh-actions"><a className="pz-button" href={APP_URL}>Book a pickup <ArrowUpRight size={16}/></a><a className="pz-text-link" href={`tel:${site.phone}`}>Call {site.phoneDisplay}</a></div>;
}

/** Visible breadcrumb and its BreadcrumbList schema, from one list. The last item is the current page. */
export function Breadcrumb({ items }: { items: { name: string; path: string }[] }) {
  return <><JsonLd data={breadcrumbSchema(items)}/><nav aria-label="Breadcrumb" className="pz-container refresh-breadcrumb">{items.map((item, i) => <span key={item.path} style={{ display: "contents" }}>{i > 0 && <span aria-hidden="true">/</span>}{i < items.length - 1 ? <Link href={item.path}>{item.name}</Link> : <span aria-current="page">{item.name}</span>}</span>)}</nav></>;
}

/** "Areas we serve" line for the footer, plus the brand spellings people search for. */
export function FooterAreas({ alsoSearchedAs }: { alsoSearchedAs: readonly string[] }) {
  return <div className="pz-container"><div className="footer-areas">
    <h2>Areas we serve</h2>
    <Link href="/laundry/dombivli-east">Laundry in Dombivli East {SERVED_PINCODE}</Link>
    <Link href="/laundry/dombivli-east/pickup-delivery">Pickup &amp; delivery</Link>
    <Link href="/laundry/dombivli-east/saree-suit-wedding-dry-cleaning">Saree &amp; wedding dry cleaning</Link>
    <Link href="/services/steam-ironing">Istri &amp; steam press</Link>
    <Link href="/laundry/kalyan-dombivli-west">Kalyan &amp; Dombivli West</Link>
    <p>Also searched as: {alsoSearchedAs.join(", ")}.</p>
  </div></div>;
}

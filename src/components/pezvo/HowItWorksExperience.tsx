"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, Check, Pause, Play } from "lucide-react";

const steps = [
  {
    id: "request", label: "Choose & request", title: "A fresh start, on your terms.",
    text: "Choose the care you need and share your Dombivli East address and preferred pickup time. Book through PEZVO online, or speak with us on WhatsApp or by phone.",
    details: ["Tell us the service and the pieces you have in mind.", "Share your address, contact number and any deadline."],
    note: "Not sure which service? We can help you choose.", image: "/app-preview/home-light.png", alt: "Preview of the PEZVO app home screen with the Schedule a pickup button", phone: true,
    href: "/services", link: "Find the right care",
  },
  {
    id: "collect", label: "Pickup & assessment", title: "From your doorstep, with care.",
    text: "We confirm the pickup arrangements with you. At handover, point out anything that needs extra attention so the team can assess the items and their care requirements.",
    details: ["Highlight stains, delicate trims and existing damage.", "Confirm the items, treatment and final quote before cleaning."],
    note: "Pickup availability is confirmed for your exact address.", image: "/media/doorstep-care.webp", alt: "Garments being collected at a customer's doorway", phone: false,
    href: "/stores", link: "Our Dombivli East store",
  },
  {
    id: "care", label: "Clean & finish", title: "The right attention, piece by piece.",
    text: "The care label, fabric and condition guide the agreed treatment. Cleaning and finishing depend on the service selected, followed by a check before packing.",
    details: ["Dry cleaning, shoe care and linen care follow different treatments.", "Steam ironing finishes clean garments; it does not include washing."],
    note: "Delicate pieces and stains are assessed individually. Results can vary.", image: "/media/blazer-care.webp", alt: "Close-up of a dark blazer being carefully steam finished", phone: false,
    href: "/services", link: "Explore our services",
  },
  {
    id: "return", label: "Pack & return", title: "Back to you. Ready for life.",
    text: "Your pieces are finished and packed for their return. We agree the delivery arrangements with you, so you know when to expect your order back.",
    details: ["Return timing depends on the items and care required.", "Check your items at handover and contact us with any questions."],
    note: "Have an event coming up? Tell us before booking so we can discuss timing.", image: "/media/pezvo-delivery-droplet.webp", alt: "PEZVO delivery concept showing a branded bag of clothes arriving at a home", phone: false,
    href: "/contact", link: "Talk to our team",
  },
];

export function CareFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (!visible || document.hidden || motion.matches || userPaused.current) el.pause();
      else void el.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, {threshold: 0.15});
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); motion.removeEventListener("change", sync); };
  }, []);
  function toggle() {
    const el = video.current;
    if (!el) return;
    if (el.paused) { userPaused.current = false; void el.play().catch(() => {}); }
    else { userPaused.current = true; el.pause(); }
  }
  return <figure className="how-film">
    <video ref={video} loop muted playsInline preload="metadata" poster="/media/garment-steaming.webp" aria-hidden="true" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}><source src="/media/garment-steaming.mp4" type="video/mp4"/></video>
    <figcaption><span>THE ART OF EVERYDAY CARE</span><button type="button" onClick={toggle} aria-label={playing ? "Pause care video" : "Play care video"}>{playing ? <Pause size={18}/> : <Play size={18}/>}</button></figcaption>
  </figure>;
}

export function DetailedJourney() {
  const root = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setCurrent(Number((entry.target as HTMLElement).dataset.careStep));
    }, {rootMargin: "-25% 0px -45% 0px", threshold: 0});
    el.querySelectorAll("[data-care-step]").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return <div className="how-journey-layout" ref={root}>
    <aside className="how-journey-index"><p className="pz-eyebrow">YOUR CARE JOURNEY</p><nav aria-label="Care journey steps"><ol>{steps.map((step, i) => <li key={step.id}><a href={`#${step.id}`} aria-current={current === i ? "step" : undefined}><span>0{i + 1}</span>{step.label}</a></li>)}</ol></nav><p>Four simple steps.<br/>Care in every detail.</p><ArrowDown size={22} strokeWidth={1.3} aria-hidden="true"/></aside>
    <div className="how-journey-steps">{steps.map((step, i) => <article key={step.id} id={step.id} data-care-step={i} data-current={current === i} className="how-step">
      <div className="how-step-content"><p className="how-step-label"><span>0{i + 1}</span>{step.label}</p><h3>{step.title}</h3><p>{step.text}</p><ul>{step.details.map(detail => <li key={detail}><Check size={16} aria-hidden="true"/>{detail}</li>)}</ul><Link href={step.href} className="pz-text-link">{step.link}</Link></div>
      <figure className={`how-step-image ${step.phone ? "how-step-phone" : ""}`}><Image src={step.image} alt={step.alt} fill sizes="(max-width: 700px) 90vw, (max-width: 1100px) 40vw, 320px"/>{step.phone && <figcaption>PEZVO app · interface preview</figcaption>}</figure>
      <p className="how-step-note">{step.note}</p>
    </article>)}</div>
  </div>;
}

const prep = [
  {title: "Empty pockets", text: "Remove money, keys, tissues and personal belongings."},
  {title: "Keep care labels attached", text: "They help the team assess the right treatment for your items."},
  {title: "Flag stains & special details", text: "Mention stains, loose trims, existing damage and previous treatments."},
  {title: "Share your timing", text: "Have your address ready and let us know about any special deadline."},
];

export function PickupChecklist() {
  const [checked, setChecked] = useState<string[]>([]);
  return <div className="how-checklist"><div className="how-checklist-top"><span>YOUR PICKUP CHECKLIST</span><span role="status">{checked.length} of {prep.length} ready</span></div>
    <div className="how-checklist-progress" aria-hidden="true"><span style={{width: `${checked.length / prep.length * 100}%`}}/></div>
    <fieldset><legend className="sr-only">Prepare for your PEZVO pickup</legend>{prep.map(item => <label className="how-checklist-item" key={item.title}><input type="checkbox" checked={checked.includes(item.title)} onChange={e => setChecked(previous => e.target.checked ? [...previous, item.title] : previous.filter(title => title !== item.title))}/><span><strong>{item.title}</strong><span>{item.text}</span></span></label>)}</fieldset>
    <p className="how-checklist-result">{checked.length === prep.length ? "All set. Your checklist is ready for pickup day." : "Tick these off as you get ready. This checklist stays on this page."}</p>
  </div>;
}

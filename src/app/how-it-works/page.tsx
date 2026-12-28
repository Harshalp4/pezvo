import LaundryProcess from "@/components/pezvo/LaundryProcess";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, CalendarClock, MapPin, ReceiptText, MessageCircle } from "lucide-react";
import { CareFilm, DetailedJourney, PickupChecklist } from "@/components/pezvo/HowItWorksExperience";
import { RefreshClosing } from "@/components/pezvo/RefreshSections";
import { APP_URL, site, whatsappLink } from "@/lib/site";
import "./how-it-works.css";

export const metadata = pageMetadata("How PEZVO Works: Laundry Pickup, Care & Delivery", "See how PEZVO laundry pickup works in Dombivli East 421204, from booking a slot in the app to doorstep delivery, with a checklist and first-pickup FAQs.", "/how-it-works");

const questions = [
  ["How do I book my first pickup?", "Open the PEZVO web app using Book a pickup, or contact us by phone or WhatsApp. Share your items, address and preferred timing. Check your booking details and confirm any special requirements with the team."],
  ["Where do you collect and deliver?", "PEZVO currently serves Dombivli East. Share your exact address so the team can confirm pickup arrangements. You can also visit our Runwal Gardens store."],
  ["Is there a minimum order or a pickup charge?", "Ask the team to confirm the applicable minimum quantity, order value and pickup or delivery charges before booking. These should be included in the details agreed for your order."],
  ["How is the final price decided?", "Use the rate card as your starting point. The item type, fabric, size and any special treatment can affect the quote. We confirm the final price and agreed care before cleaning."],
  ["How long will cleaning take?", "The return window depends on the service and the condition of your items. Share a deadline before booking, and the team will confirm what is possible. Urgent service is subject to availability."],
  ["Does steam ironing include washing?", "No. Steam ironing is a finishing service for clean garments. If your pieces need cleaning too, let the team know so the appropriate service can be selected."],
  ["What if an item has a stain or needs special care?", "Point out the stain and share anything you know about its cause or previous treatment. Keep care labels attached. The team assesses suitability and discusses limitations; every stain and fabric responds differently."],
  ["How do I change a pickup or ask about my order?", "Contact the PEZVO team as early as possible with your booking details. We’ll check the order and discuss any change to pickup or delivery arrangements with you."],
];

export default function HowItWorks() {
  return <div className="how-page">
    <section className="how-hero"><div className="pz-container how-hero-grid"><div className="how-hero-copy">
      <p className="pz-eyebrow">THE PEZVO WAY · DOMBIVLI EAST</p><h1>From your doorstep.<br/><em>Back to your favourites.</em></h1><p className="how-lede">A simple pickup. Thoughtful care. A fresh return.<br/>Here’s what happens, every step of the way.</p>
      <div className="refresh-actions"><a className="pz-button" href={APP_URL}>Book a pickup <ArrowUpRight size={18}/></a><a href="#care-journey" className="pz-text-link">Follow the journey <ArrowDown size={17}/></a></div>
      <p className="how-hero-footnote">Your pieces. Your preferences. Our attention.</p>
    </div><CareFilm/></div></section>

    <section className="how-expectations" aria-label="Before you book"><div className="pz-container">
      <div><MapPin size={22} strokeWidth={1.5}/><p><strong>Local care</strong><span>Currently serving Dombivli East</span></p></div>
      <div><ReceiptText size={22} strokeWidth={1.5}/><p><strong>Clear before we begin</strong><span>Care and final quote confirmed with you</span></p></div>
      <div><CalendarClock size={22} strokeWidth={1.5}/><p><strong>A return that’s agreed</strong><span>Timing confirmed for your items</span></p></div>
    </div></section>

    <section className="how-section" id="care-journey"><div className="pz-container"><div className="how-section-heading"><div><p className="pz-eyebrow">FROM FIRST HELLO TO FINAL HANDOVER</p><h2>Good care.<br/><em>Nothing left unclear.</em></h2></div><p>You take the first step. We’ll guide you through the rest, with the details agreed before care begins.</p></div><DetailedJourney/></div></section>

    <LaundryProcess detailed/>

    <section className="how-section how-service-guide"><div className="pz-container"><div className="how-section-heading"><div><p className="pz-eyebrow">THE RIGHT START MAKES A DIFFERENCE</p><h2>What kind of care<br/><em>does it need?</em></h2></div><p>Choose a starting point. Our team can help if you’re unsure about a fabric or finish.</p></div>
      <div className="how-service-options">{[
        {title:"It needs cleaning.",label:"DRY CLEANING",text:"For tailored garments, occasion wear and pieces that need specialist assessment.",image:"/pricing/blazer.webp",href:"/services/dry-cleaning"},
        {title:"It needs a crisp finish.",label:"STEAM IRONING",text:"For clean shirts, trousers and everyday pieces that need pressing. Washing is not included.",image:"/pricing/shirt.webp",href:"/services/steam-ironing"},
        {title:"It’s something different.",label:"SPECIALIST & HOME CARE",text:"Shoes, linen, curtains and more. Tell us what you have; we’ll discuss suitable care.",image:"/gallery/shoes-white.webp",href:"/services"},
      ].map(service => <Link className="how-service-option" href={service.href} key={service.title}><div><Image src={service.image} alt="" fill sizes="(max-width:700px) 90vw, 33vw"/></div><section><span>{service.label}</span><h3>{service.title}</h3><p>{service.text}</p><span className="how-option-link">Explore care <ArrowUpRight size={17}/></span></section></Link>)}</div>
    </div></section>

    <section className="how-section"><div className="pz-container how-prep-grid"><div className="how-prep-copy"><p className="pz-eyebrow">BEFORE WE ARRIVE</p><h2>A little preparation.<br/><em>A smoother pickup.</em></h2><p>Four small things to check before handing over your pieces. No complicated sorting routine required.</p><figure className="how-prep-image"><Image src="/media/precision-press.webp" alt="A shirt being carefully pressed, with gloved hands holding the fabric" fill sizes="(max-width:700px) 90vw, 45vw"/></figure></div><PickupChecklist/></div></section>

    <section className="how-arrangements"><div className="pz-container"><div><p className="pz-eyebrow">LET’S GET THE DETAILS RIGHT</p><h2>A special date?<br/><em>A larger order?</em></h2><p>Tell us what you need before booking. We’ll discuss the care, quantities, pickup arrangements and expected return with you.</p></div><div className="how-arrangement-links"><a href={whatsappLink("Hi PEZVO, I'd like to discuss pickup timing and care for my items in Dombivli East.")} target="_blank" rel="noopener noreferrer"><CalendarClock size={24}/><span><strong>Have a deadline?</strong><small>Discuss timing with our team</small></span><ArrowUpRight size={20}/></a><Link href="/business"><ReceiptText size={24}/><span><strong>Booking for your business?</strong><small>Uniforms, linen & bulk enquiries</small></span><ArrowUpRight size={20}/></Link><Link href="/stores"><MapPin size={24}/><span><strong>Prefer to visit?</strong><small>Find us at Runwal Gardens</small></span><ArrowUpRight size={20}/></Link></div></div></section>

    <section className="how-section how-questions"><div className="pz-container how-questions-grid"><div><p className="pz-eyebrow">YOUR FIRST PICKUP, MADE SIMPLE</p><h2>A few things<br/><em>worth knowing.</em></h2><p>Clear answers before your clothes leave home.</p><Link href="/pricing" className="pz-text-link">Browse the rate card <ArrowUpRight size={17}/></Link></div><div className="pz-faq">{questions.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div><div className="pz-container"><div className="how-help"><MessageCircle size={24}/><p>Still have a question? We’re here {site.hours.display}.</p><a href={`tel:${site.phone}`} className="pz-text-link">{site.phoneDisplay} <ArrowUpRight size={17}/></a></div></div></section>
    <RefreshClosing/>
  </div>;
}

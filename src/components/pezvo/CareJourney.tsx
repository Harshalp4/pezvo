"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Pause, Play, RotateCcw } from "lucide-react";
import Action from "./Action";
import BrandDrop from "./BrandDrop";
import JourneyIllustration from "./JourneyIllustration";
import "./care-journey.css";

const steps = [
  { name: "Request", label: "A LITTLE ABOUT YOU", title: "Your time.", accent: "Your doorstep.", description: "Tell us what needs care and when a pickup would suit you. We’ll get in touch to confirm the details.", note: "A request starts a conversation. Your pickup is confirmed by our team.", points: ["Choose the care you need", "Share your preferred pickup time"], caption: "It starts with your favourite shirt.", next: "Next, we come to you" },
  { name: "Collect", label: "FROM YOUR DOORSTEP", title: "You hand it over.", accent: "We take care.", description: "Once your collection is agreed, our team picks up your garments. Let us know about stains, delicate details or a date you need them back.", note: "Pickup availability is confirmed for your address.", points: ["Collection at the agreed time", "Your care instructions come with us"], caption: "A little less on your to-do list.", next: "See the care behind the clean" },
  { name: "Care", label: "THE DETAILS MATTER", title: "Considered care.", accent: "A beautiful finish.", description: "We look at the fabric and care label, assess what needs attention, then clean and finish your garment with the appropriate treatment.", note: "The right treatment depends on the garment. Prices and any care limitations are discussed before cleaning.", points: ["Fabric and care-label assessment", "Cleaning, finishing and a final check"], caption: "Every fabric has its own story.", next: "Then, back to your wardrobe" },
  { name: "Return", label: "FRESHNESS, DELIVERED.", title: "Back with you.", accent: "Ready for what’s next.", description: "Cleaned, finished and carefully packed, your garments return to your doorstep. Your favourites, ready for another day.", note: "The team confirms your delivery window. Mention any special deadline when arranging your pickup.", points: ["Carefully packed for the journey", "Delivery arranged with you"], caption: "Same favourite. A fresh beginning.", next: "Start the journey again" },
];

export default function CareJourney({ expanded = false }: { expanded?: boolean }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);
  const section = useRef<HTMLElement>(null);
  const panelId = useId();
  const step = steps[active];
  const running = playing && inView && visible && !reducedMotion;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motionChanged = () => { setReducedMotion(preference.matches); if (preference.matches) setPlaying(false); };
    const visibilityChanged = () => { setVisible(!document.hidden); if (document.hidden) setPlaying(false); };
    motionChanged();
    visibilityChanged();
    preference.addEventListener("change", motionChanged);
    document.addEventListener("visibilitychange", visibilityChanged);
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (!entry.isIntersecting) setPlaying(false);
    }, { threshold: .15 });
    if (section.current) observer.observe(section.current);
    return () => { observer.disconnect(); preference.removeEventListener("change", motionChanged); document.removeEventListener("visibilitychange", visibilityChanged); };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (active === steps.length - 1) setPlaying(false);
      else setActive(value => value + 1);
    }, 4800);
    return () => window.clearTimeout(timer);
  }, [running, active]);

  function choose(index: number) { setPlaying(false); setActive(index); }

  return <section ref={section} className={`pz-journey ${expanded ? "pz-journey-expanded" : ""}`} id="how-it-works" aria-labelledby="journey-title" data-animate={inView && !reducedMotion}>
    <div className="pz-container">
      <div className="pz-journey-heading">
        <div><p className="pz-eyebrow"><BrandDrop /> THE PEZVO JOURNEY</p><h2 id="journey-title">One favourite shirt.<br /><em>Four thoughtful steps.</em></h2></div>
        <div className="pz-journey-intro"><p>From your wardrobe, into our care.<br /> And back where it belongs.</p><span>Explore each step below.</span></div>
      </div>

      <div className="pz-journey-board" onFocusCapture={event => { if (!(event.target as HTMLElement).closest(".pz-journey-play")) setPlaying(false); }}>
        <div className="pz-journey-toolbar"><span>FOLLOW YOUR GARMENT <span aria-hidden="true">/</span> <b>0{active + 1}—04</b></span>
          {!reducedMotion && <button className="pz-journey-play" type="button" aria-pressed={playing} onClick={() => { if (playing) setPlaying(false); else { setActive(0); setPlaying(true); } }}>{playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}{playing ? "Pause journey" : "Play journey"}</button>}
        </div>
        <div className="pz-journey-navigation" aria-label="Explore the four care steps">
          {steps.map((item, index) => <button type="button" key={item.name} aria-pressed={active === index} aria-controls={panelId} className={`${active === index ? "is-active" : ""} ${index < active ? "is-complete" : ""}`} onClick={() => choose(index)}>
            <span className="pz-journey-step-number">0{index + 1}</span><span>{item.name}</span><span className="pz-journey-step-line" aria-hidden="true"><i key={`${active}-${playing}`} className={active === index && running ? "is-running" : ""} /></span>
          </button>)}
        </div>
        <div className="pz-journey-stage" id={panelId} aria-live={running ? "off" : "polite"} aria-atomic="true">
          <div className="pz-journey-visual" aria-hidden="true">
            <div key={active} className="pz-journey-scene"><JourneyIllustration step={active} /></div>
            <p className="pz-journey-caption"><span>PEZVO CARE NOTES</span>{step.caption}</p>
          </div>
          <div className="pz-journey-copy">
            <div className="pz-journey-copy-stack">
              {steps.map((item, index) => <div key={item.name} className={`pz-journey-copy-inner ${active === index ? "is-active" : ""}`} aria-hidden={active !== index}>
                <p className="pz-eyebrow"><span>0{index + 1}</span> {item.label}</p>
                <h3>{item.title}<br /><em>{item.accent}</em></h3>
                <p className="pz-journey-description">{item.description}</p>
                <ul>{item.points.map(point => <li key={point}><Check size={15} strokeWidth={1.7} aria-hidden="true" />{point}</li>)}</ul>
                {expanded && <p className="pz-journey-note">{item.note}</p>}
              </div>)}
            </div>
            <button className="pz-journey-next" type="button" onClick={() => choose((active + 1) % steps.length)}>{step.next}{active === 3 ? <RotateCcw size={17} aria-hidden="true" /> : <ArrowRight size={19} aria-hidden="true" />}</button>
          </div>
        </div>
      </div>
      <div className="pz-journey-footer"><Action source={expanded ? "journey-page" : "journey-home"}>Let’s start with a pickup</Action>{expanded ? <p>Care, pricing and delivery.<br />Confirmed with you before we begin.</p> : <Link className="pz-text-link" href="/how-it-works">A closer look at our process <ArrowUpRight size={17} aria-hidden="true" /></Link>}</div>
    </div>
  </section>;
}

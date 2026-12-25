"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarClock, ReceiptText, Gift, Pause, Play, RotateCcw, ChevronLeft, ChevronRight, Smartphone, Hand, CheckCircle2 } from "lucide-react";
import { APP_URL } from "@/lib/site";
import { APP_DEMO_CHAPTERS, APP_DEMO_SECONDS } from "@/lib/app-demo";
import taps from "@/lib/app-taps.json";
const features=[
  {id:"pickup",number:"01",icon:CalendarClock,title:"Pick a time that fits.",label:"QUICK PICKUP",text:"See available pickup slots from your home screen, with your saved address close at hand.",image:"simulator-home.png",alt:"Actual PEZVO app home screen with available pickup slots"},
  {id:"review",number:"02",icon:Smartphone,title:"Your care. Your choice.",label:"REVIEW BEFORE YOU BOOK",text:"Check pickup details, choose your care and review the terms before confirming.",image:"simulator-review.png",alt:"Actual PEZVO pickup review with time, address and care details"},
  {id:"orders",number:"03",icon:ReceiptText,title:"From pickup to delivered.",label:"ORDER UPDATES",text:"Follow your order through care, see its completed status and find the invoice in one place.",image:"simulator-detail.png",alt:"Actual PEZVO order detail screen showing rider-assigned status"},
  {id:"rewards",number:"04",icon:Gift,title:"A little extra, for you.",label:"PEZVO CASH & REWARDS",text:"Scratch cards, Spin & Win and your daily streak add real rupees to your Pezvo Cash. Eligibility and offer terms apply.",image:"simulator-rewards-dec10.png",alt:"PEZVO rewards screen with Pezvo Cash and wardrobe passport"},
];
export default function AppShowcase({page=false}:{page?:boolean}) {
 const Heading=page?"h1":"h2";
 const [chapter,setChapter]=useState(0),[time,setTime]=useState(0);
 const [userPaused,setUserPaused]=useState(false),[visible,setVisible]=useState(false);
 const [pageVisible,setPageVisible]=useState(true),[reduced,setReduced]=useState(true);
 const [manualMotion,setManualMotion]=useState(false),[slidesOnly,setSlidesOnly]=useState(false);
 const video=useRef<HTMLVideoElement>(null),phone=useRef<HTMLElement>(null),pendingSeek=useRef<number|null>(null);
 const moving=visible&&pageVisible&&!userPaused&&(!reduced||manualMotion);
 const current=APP_DEMO_CHAPTERS[chapter];
 const tap=taps.find(c=>time>=c.start&&time<c.end);
 const guidance=["Choose a pickup time that fits your day.","Review your time, address and garment care.","Follow your pickup and care updates.","Delivered, with your invoice in one place.","A little surprise after your fresh return.","See your coupons and their offer terms.",time<23?"Ready for a spin? Watch the button below.":"The wheel is spinning…", "Congratulations! Your 25% discount appears."][chapter];
 useEffect(()=>{
   const media=matchMedia("(prefers-reduced-motion: reduce)");
   const updateMotion=()=>{setReduced(media.matches);setManualMotion(false);};updateMotion();
   const updateVisibility=()=>setPageVisible(!document.hidden);updateVisibility();
   media.addEventListener("change",updateMotion);document.addEventListener("visibilitychange",updateVisibility);
   const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.15});
   if(phone.current)observer.observe(phone.current);
   return()=>{observer.disconnect();media.removeEventListener("change",updateMotion);document.removeEventListener("visibilitychange",updateVisibility);};
 },[]);
 useEffect(()=>{
   const v=video.current;if(!v)return;
   if(!moving||slidesOnly){v.pause();return;}
   let cancelled=false;v.muted=true;
   v.play().catch(()=>{if(!cancelled)setSlidesOnly(true);});
   return()=>{cancelled=true;v.pause();};
 },[moving,slidesOnly]);
 useEffect(()=>{
   if(!slidesOnly||!moving)return;
   const timer=setInterval(()=>setChapter(n=>{const next=(n+1)%APP_DEMO_CHAPTERS.length;setTime(APP_DEMO_CHAPTERS[next].start);return next;}),3800);
   return()=>clearInterval(timer);
 },[slidesOnly,moving]);
 function seekChapter(index:number){
   const next=(index+APP_DEMO_CHAPTERS.length)%APP_DEMO_CHAPTERS.length;
   setChapter(next);setTime(APP_DEMO_CHAPTERS[next].start);
   if(video.current?.readyState){video.current.currentTime=APP_DEMO_CHAPTERS[next].start;}
   else pendingSeek.current=APP_DEMO_CHAPTERS[next].start;
 }
 function toggle(){if(userPaused||(reduced&&!manualMotion)){setManualMotion(true);setUserPaused(false);}else setUserPaused(true);}
 function showFeature(index:number){
   seekChapter(APP_DEMO_CHAPTERS.findIndex(c=>c.feature===index));
   if(matchMedia("(max-width: 800px)").matches)requestAnimationFrame(()=>phone.current?.scrollIntoView({block:"start",behavior:reduced?"auto":"smooth"}));
 }
 function syncTime(){const t=video.current?.currentTime||0;setTime(t);const index=APP_DEMO_CHAPTERS.findIndex(c=>t>=c.start&&t<c.end);if(index>=0)setChapter(index);}
 return <section className="app-story" id="pezvo-app"><div className="pz-container">
  <header className="app-story-heading"><p className="pz-eyebrow">THE PEZVO APP · CARE AT YOUR FINGERTIPS</p><Heading>Your pickup.<br/><em>A few taps away.</em></Heading><p>Less time organising laundry. More time for you.<br/>Explore the real PEZVO app, from a quick pickup request to your next fresh return.</p><div className="app-story-actions"><a href={APP_URL} className="pz-button">Book a pickup <ArrowUpRight size={17}/></a><Link href={page?"#downloads":"/app#downloads"} className="pz-text-link">Get the app <ArrowUpRight size={17}/></Link></div></header>
  <div className="app-story-demo">
   {features.map((f,i)=><button key={f.id} type="button" className={`app-feature app-feature-${i+1}`} data-active={current.feature===i} aria-pressed={current.feature===i} aria-controls="app-demo-screen" onClick={()=>showFeature(i)}><span className="app-feature-top"><f.icon size={23} strokeWidth={1.5}/><span>{f.label}</span><small>{f.number}</small></span><strong>{f.title}</strong><p>{f.text}</p><span className="app-feature-view">Watch this chapter <ArrowUpRight size={15}/></span></button>)}
   <figure ref={phone} className="app-demo-phone">
    <div className="app-demo-device" id="app-demo-screen">
     <Image src={`/app-preview/${current.image}`} alt={`PEZVO app showcase: ${current.title}`} width={1206} height={2622} sizes="(max-width:700px) 280px, 300px" className={slidesOnly||reduced&&!manualMotion?"":"app-screen-hidden"}/>
     <video ref={video} className={slidesOnly||reduced&&!manualMotion?"app-screen-hidden":""} muted playsInline loop preload="metadata" poster="/app-preview/simulator-home.png" aria-label="PEZVO app journey: booking, delivery and rewards" onTimeUpdate={syncTime} onError={()=>setSlidesOnly(true)} onLoadedMetadata={()=>{if(pendingSeek.current!==null&&video.current){video.current.currentTime=pendingSeek.current;pendingSeek.current=null;}}}>
      <source src="/app-preview/pezvo-guided-app-tour.mp4" type="video/mp4"/><track kind="captions" src="/app-preview/journey-25.vtt" srcLang="en" label="English"/>
     </video>
    </div>
    <div className="app-demo-chapter"><span>{String(chapter+1).padStart(2,"0")} / {String(APP_DEMO_CHAPTERS.length).padStart(2,"0")}</span><strong>{current.title}</strong></div>
    <p className="app-demo-action" data-tapping={!!tap}>{tap?<Hand size={15}/>:<CheckCircle2 size={15}/>}<span>{tap?tap.label:guidance}</span></p>
    <div className="app-demo-progress" aria-hidden="true"><span style={{width:`${Math.min(100,time/APP_DEMO_SECONDS*100)}%`}}/></div>
    <div className="app-demo-controls"><button onClick={()=>seekChapter(chapter-1)} aria-label="Previous app chapter"><ChevronLeft size={17}/></button><button onClick={toggle} className="app-demo-toggle" aria-label={userPaused||reduced&&!manualMotion?"Play app demo":"Pause app demo"}>{userPaused||reduced&&!manualMotion?<Play size={16}/>:<Pause size={16}/>} {userPaused||reduced&&!manualMotion?"Play":"Pause"}</button><button onClick={()=>seekChapter(0)} aria-label="Restart app demo"><RotateCcw size={16}/></button><button onClick={()=>seekChapter(chapter+1)} aria-label="Next app chapter"><ChevronRight size={17}/></button></div>
    <figcaption>{slidesOnly?"App screens · rotating preview":`App preview · ${APP_DEMO_SECONDS}-second tour · sound off`}</figcaption>
   </figure>
  </div>
  <p className="app-demo-disclosure">Recorded in the PEZVO demo app, with edited 25% reward examples. Includes an existing completed order. Reward screens are illustrative, not guaranteed wins or live coupons; eligibility and offer terms apply. Currently serving Dombivli East.</p>
 </div></section>;
}

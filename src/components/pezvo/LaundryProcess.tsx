"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play } from "lucide-react";

const stages = [
  {name:"Sorting",short:"The right start",text:"Separate by colour, fabric and care label to choose a suitable treatment."},
  {name:"Spotting",short:"Attention to the detail",text:"Assess individual marks and pre-treat suitable stains before cleaning."},
  {name:"Washing",short:"A considered clean",text:"Use a wash programme suited to washable fabrics and their care needs."},
  {name:"Extraction",short:"Less excess water",text:"A controlled spin removes excess water where the garment allows it."},
  {name:"Drying",short:"Gentle on the fabric",text:"Choose an appropriate drying method and temperature for the material."},
  {name:"Ironing",short:"The finishing touch",text:"Press with suitable heat and steam, then check the finish before packing."},
  {name:"Packaging",short:"Ready for a fresh return",text:"Fold or hang each piece, check the order and protect it with suitable packaging for delivery."},
];
function Shirt({x=0,y=0}:{x?:number;y?:number}) {return <g transform={`translate(${x} ${y})`}><path d="M42 36 28 43 18 63 32 70 37 60V108H83V60L88 70 102 63 92 43 78 36Q60 49 42 36Z"/><path d="m49 39 11 13 11-13M60 53v47"/><circle cx="65" cy="65" r="1"/><circle cx="65" cy="79" r="1"/></g>}
function Illustration({index}:{index:number}) {return <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  <path d="M17 135H143" opacity=".18"/>
  {index===0?<><g className="laundry-sort-back" opacity=".35"><Shirt x={36} y={-8}/></g><g className="laundry-sort-front"><Shirt x={-5} y={10}/></g><path d="m92 115 7 7 15-17" className="laundry-accent"/></>:null}
  {index===1?<><Shirt x={20} y={15}/><circle className="laundry-stain" cx="95" cy="81" r="7" fill="currentColor" opacity=".25"/><path className="laundry-drop laundry-accent" d="M95 25q-13 17-13 23a13 13 0 0 0 26 0q0-6-13-23Z"/><path className="laundry-spark" d="M111 75h10m-5-5v10"/></>:null}
  {index===2||index===3?<><rect x="33" y="24" width="94" height="108" rx="9"/><path d="M33 47h94m-81-11h17"/><circle cx="112" cy="36" r="3" className="laundry-accent"/><circle cx="80" cy="87" r="31"/><g className={index===3?"laundry-spin":"laundry-tumble"}><path d="M56 72q15-13 26 3t22 0M56 98q16 15 29 0t20 0"/><path d="M67 62q-5 19 10 24" opacity=".45"/></g>{index===2?<path className="laundry-wave laundry-accent" d="M53 94q14-12 27 0t27 0"/>:<><path className="laundry-drip laundry-accent" d="M17 94v13m126-25v13m-6 17v9"/><path className="laundry-accent" d="m15 72 6-7m118-6 7 7"/></>}</>:null}
  {index===4?<><path d="M29 32h102M42 32v12m76-12v12"/><g className="laundry-dry-shirt"><Shirt x={20} y={12}/></g><g className="laundry-air laundry-accent"><path d="M18 68h13q10 0 5-7M122 84h16q10 0 5-7M15 108h14"/></g></>:null}
  {index===5?<><path d="M23 127h116l-12 7H34Z"/><g className="laundry-iron"><path d="M30 112q6-34 40-38h43l18 38ZM64 74V59h37l12 15M42 103h83"/><path d="M101 59v-8h19q15 0 15-12"/></g><g className="laundry-steam laundry-accent"><path d="M42 67q-9-9 0-18t0-18M61 52q-9-9 0-18M83 46q-9-9 0-18"/></g></>:null}
  {index===6?<><g className="laundry-pack-garment"><rect x="57" y="43" width="46" height="63" rx="4"/><path d="m66 43 14 14 14-14M80 58v39m-14-54 4 13 10-6 10 6 4-13"/><path d="M64 88h12m9 0h11" opacity=".4"/></g><path d="M39 67h82v63H39Z"/><path d="M39 67 30 55h23m68 12 9-12h-23"/><path className="laundry-pack-flap" d="m39 67 41 20 41-20"/><g className="laundry-pack-seal laundry-accent"><circle cx="80" cy="105" r="12"/><path d="m74 105 4 4 8-9"/></g></>:null}
</svg>}
export default function LaundryProcess({detailed=false}:{detailed?:boolean}) {
  const ref=useRef<HTMLElement>(null);const [visible,setVisible]=useState(false);const [reduced,setReduced]=useState(true);const [paused,setPaused]=useState(false);const [active,setActive]=useState(0);
  useEffect(()=>{const media=matchMedia("(prefers-reduced-motion: reduce)");const update=()=>setReduced(media.matches);update();media.addEventListener("change",update);const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.15});if(ref.current)observer.observe(ref.current);const visibility=()=>{if(document.hidden)setVisible(false);else if(ref.current){const box=ref.current.getBoundingClientRect();setVisible(box.top<innerHeight&&box.bottom>0);}};document.addEventListener("visibilitychange",visibility);return()=>{media.removeEventListener("change",update);observer.disconnect();document.removeEventListener("visibilitychange",visibility);};},[]);
  const playing=visible&&!paused&&!reduced;
  useEffect(()=>{if(!playing)return;const timer=setInterval(()=>setActive(n=>(n+1)%stages.length),3200);return()=>clearInterval(timer);},[playing]);
  return <section ref={ref} className={`laundry-process ${detailed?"laundry-process-detailed":""}`} data-playing={playing} id="inside-the-care"><div className="pz-container">
    <div className="laundry-heading"><div><p className="pz-eyebrow">INSIDE THE CARE</p><h2>Good laundry is a process.<br/><em>Care is in every step.</em></h2></div><div><p>From the first sort to the final fold and pack. A closer look at the work behind a fresh return.</p>{!reduced&&<button className="laundry-toggle" onClick={()=>setPaused(p=>!p)} aria-label={paused?"Play laundry animation":"Pause laundry animation"}>{paused?<Play size={15}/>:<Pause size={15}/>} {paused?"Play sequence":"Pause sequence"}</button>}</div></div>
    <ol className="laundry-stages">{stages.map((s,i)=><li key={s.name} data-active={active===i&&!reduced}><div className="laundry-stage-art"><span className="laundry-number">0{i+1}</span><Illustration index={i}/></div><div className="laundry-stage-copy"><h3>{s.name}</h3><p>{detailed?s.text:s.short}</p></div></li>)}</ol>
    <div className="laundry-bottom"><p>A typical laundry sequence for washable garments. Treatment varies by fabric and service. Dry cleaning follows a different process; steam ironing does not include washing.</p>{!detailed&&<Link href="/how-it-works#inside-the-care" className="pz-text-link">Explore the care process <ArrowUpRight size={17}/></Link>}</div>
  </div></section>;
}

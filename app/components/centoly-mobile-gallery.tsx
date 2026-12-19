"use client";
import { useRef, useState } from "react";

export default function CentolyMobileGallery({language}:{language:'de'|'en'}) {
 const de=language==='de';
 const labels=de?['Profile','Kontaktdaten','Angaben auswählen','QR-Code teilen','Meine Visitenkarten']:['Profiles','Contact details','Choose details','Share QR code','My business cards'];
 const frames=[{x:74,w:440},{x:574,w:439},{x:1075,w:438},{x:1575,w:438}];
 const track=useRef<HTMLDivElement>(null);
 const [active,setActive]=useState(0);
 function go(index:number){const el=track.current;const child=el?.children[index] as HTMLElement|undefined;if(el&&child)el.scrollTo({left:child.offsetLeft,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
 return <div className="centoly-mobile-gallery">
  <p className="centoly-swipe-hint">{de?'App-Ansichten · Seitlich wischen':'App screens · Swipe sideways'}</p>
  <div className="centoly-screen-track" ref={track} role="region" aria-label={de?'Centoly App-Ansichten':'Centoly app screens'} aria-roledescription={de?'Karussell':'carousel'} tabIndex={0}
   onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();go(Math.max(0,Math.min(labels.length-1,active+(e.key==='ArrowRight'?1:-1))));}}}
   onScroll={e=>{e.stopPropagation();const el=e.currentTarget;let closest=0;let distance=Infinity;Array.from(el.children).forEach((child,i)=>{const d=Math.abs((child as HTMLElement).offsetLeft-el.scrollLeft);if(d<distance){distance=d;closest=i;}});setActive(closest);}}>
   {labels.map((label,i)=><figure className="centoly-screen" key={label}>
    {i<4?<svg viewBox={`${frames[i].x} 15 ${frames[i].w} 941`} role="img" aria-label={`Centoly · ${label}`} className="centoly-original-screen"><image href="/products/centoly-profiles.png" width="2048" height="973"/></svg>:<img src="/products/centoly-cards.png" width="944" height="2048" loading="lazy" decoding="async" alt={`Centoly · ${label}`}/>}
    <figcaption>{label}</figcaption>
   </figure>)}
  </div>
  <div className="centoly-screen-dots" aria-label={de?'App-Ansicht auswählen':'Choose app screen'}>{labels.map((label,i)=><button type="button" key={label} aria-label={label} aria-pressed={i===active} onClick={()=>go(i)}><span/></button>)}</div>
 </div>;
}

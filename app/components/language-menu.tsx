"use client";
import Link from "next/link";
import { useRef, useEffect } from "react";
export default function LanguageMenu({language, de, en}: {language: "de"|"en"; de:string; en:string}) {
 const ref=useRef<HTMLDetailsElement>(null);
 useEffect(()=>{const close=(e:PointerEvent)=>{if(!ref.current?.contains(e.target as Node)&&ref.current) ref.current.open=false;};document.addEventListener("pointerdown",close);return()=>document.removeEventListener("pointerdown",close);},[]);
 return <details className="language-menu" ref={ref} onKeyDown={e=>{if(e.key==="Escape"&&ref.current){ref.current.open=false;ref.current.querySelector("summary")?.focus();}}}><summary aria-label={language==="de"?"Sprache auswählen":"Select language"} title={language==="de"?"Sprache auswählen":"Select language"}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 6.5h14M5 17.5h14"/></svg></summary><div>{([["de",de,"Deutsch"],["en",en,"English"]] as const).map(([lang,href,label])=><Link key={lang} href={href} aria-current={language===lang?"page":undefined} onClick={()=>{document.cookie=`centof-language=${lang}; path=/; max-age=31536000; samesite=lax`;if(ref.current)ref.current.open=false;}}>{label}</Link>)}</div></details>;
}

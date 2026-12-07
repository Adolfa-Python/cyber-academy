import React,{useEffect,useRef,useState} from 'react';
import './TextEffects.css';
// Lightweight implementations of the approved React Bits-inspired effects.
// Keep the accessible text stable, even while the decorative copy animates.
function useEntrance(){
 const ref=useRef(null),[active,setActive]=useState(false);
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');let observer;
  const setup=()=>{observer?.disconnect();if(media.matches){setActive(false);return;}if(!window.IntersectionObserver){setActive(true);return;}observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setActive(true);observer.disconnect();}},{threshold:.25});if(ref.current)observer.observe(ref.current);};
  setup();media.addEventListener('change',setup);return()=>{observer?.disconnect();media.removeEventListener('change',setup);};
 },[]);return [ref,active];
}
export function DecryptedText({text,className=''}){
 const [ref,active]=useEntrance(),[display,setDisplay]=useState(text);
 useEffect(()=>{setDisplay(text);if(!active)return;let frame=0;const chars=Array.from(text),glyphs='01#%+<>',frames=20;
 const timer=setInterval(()=>{frame++;if(frame>=frames){setDisplay(text);clearInterval(timer);return;}const end=Math.floor(chars.length*frame/frames);setDisplay(chars.map((c,i)=>i<end||/\s/.test(c)?c:glyphs[Math.floor(Math.random()*glyphs.length)]).join(''));},45);
 return()=>clearInterval(timer);
 },[active,text]);
 return <span ref={ref} className={'text-decrypt '+className}><span className="effect-sr">{text}</span><span aria-hidden="true" className="decrypt-space">{text}</span><span aria-hidden="true" className="decrypt-overlay">{display}</span></span>;
}
export function SplitText({text}){
 const [ref,active]=useEntrance();return <span ref={ref} className={'text-split'+(active?' effect-entered':'')}><span className="effect-sr">{text}</span><span aria-hidden="true">{text.split(' ').map((word,i)=><React.Fragment key={i}><span className="split-word" style={{'--word-delay':Math.min(i,10)*55+'ms'}}>{word}</span>{' '}</React.Fragment>)}</span></span>;
}
export function AccentText({text,shine=false}){
 const [ref,active]=useEntrance();return <span ref={ref} className={(shine?'text-shine':'text-gradient')+(active?' effect-entered':'')}>{text}</span>;
}

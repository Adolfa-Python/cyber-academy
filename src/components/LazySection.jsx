import React,{useEffect,useRef,useState} from 'react';
export function LazySection({children,label='Carregar mais conteúdo',height=200}){
 const ref=useRef(null),[ready,setReady]=useState(false);
 useEffect(()=>{if(ready)return;if(!('IntersectionObserver' in window)){setReady(true);return;}const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setReady(true);observer.disconnect();}},{rootMargin:'200px'});observer.observe(ref.current);return()=>observer.disconnect();},[ready]);
 return <div ref={ref} className={ready?'lazy-content':'lazy-placeholder'} style={ready?undefined:{minHeight:height}}>{ready?children:<button type="button" onClick={()=>setReady(true)}>{label} ↓</button>}</div>;
}

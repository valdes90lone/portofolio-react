import { useEffect,useRef,useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { testimonialsData } from "../../data/data";
export default function Testimonials(){
  const [activeIndex,setActiveIndex]=useState(0),[paused,setPaused]=useState(false);
  const stageRef=useRef<HTMLDivElement>(null);
  const pointerStart=useRef<{x:number;y:number;id:number}|null>(null);
  const total=testimonialsData.length;
  const next=()=>setActiveIndex((i)=>(i+1)%total);
  const previous=()=>setActiveIndex((i)=>(i-1+total)%total);
  useEffect(()=>{if(paused||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const timer=window.setInterval(()=>{if(!document.hidden)next();},5500);return()=>window.clearInterval(timer);},[paused]);
  const startDrag=(e:ReactPointerEvent<HTMLDivElement>)=>{if((e.target as HTMLElement).closest("button,a,input,select,textarea"))return;if(e.pointerType==="mouse"&&e.button!==0)return;pointerStart.current={x:e.clientX,y:e.clientY,id:e.pointerId};stageRef.current?.classList.add("is-grabbing");};
  const endDrag=(e:ReactPointerEvent<HTMLDivElement>)=>{const start=pointerStart.current;if(!start||start.id!==e.pointerId)return;pointerStart.current=null;stageRef.current?.classList.remove("is-grabbing");const dx=e.clientX-start.x,dy=e.clientY-start.y;if(Math.abs(dx)<45||Math.abs(dx)<Math.abs(dy)*1.2)return;if(dx<0)next();else previous();};
  const cancelDrag=()=>{pointerStart.current=null;stageRef.current?.classList.remove("is-grabbing");};
  return <section className="testimonials-section" id="testimonials"><div className="testimonials-container">
    <div className="testimonials-heading"><span className="testimonials-eyebrow"><span/>TÉMOIGNAGES</span><h2>Ce que mes clients <span>disent de moi.</span></h2><p>Chaque collaboration est une occasion de transformer une idée en une expérience web réussie.</p></div>
    <div className="testimonial-stage" id="testimonial-stage" ref={stageRef} onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocus={()=>setPaused(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null))setPaused(false);}} onPointerDown={startDrag} onPointerUp={endDrag} onPointerCancel={cancelDrag} onLostPointerCapture={cancelDrag} aria-label="Carrousel de témoignages">
      {testimonialsData.map((item,index)=>{const prev=(activeIndex-1+total)%total,nextIndex=(activeIndex+1)%total;const state=index===activeIndex?"is-active":index===prev?"is-prev":index===nextIndex?"is-next":"";return <article className={`testimonial-card ${state}`} key={item.author+index} aria-hidden={index!==activeIndex}><div className="testimonial-card__top"><span className="testimonial-quote-icon">“</span><span className="testimonial-number">{String(index+1).padStart(2,"0")} / 03</span></div><img className="testimonial-avatar" src={item.image} alt={item.imageAlt} draggable={false}/><div className="testimonial-card__content"><p className="testimonial-quote">{item.quote}</p><div className="testimonial-card__author"><h3>{item.author}</h3><span>{item.role}</span></div></div><div className="testimonial-card__bottom"><div className="testimonial-stars" aria-label="5 étoiles">★★★★★</div><span>COLLABORATION</span></div></article>;})}
    </div>
    <div className="testimonial-controls"><button className="testimonial-arrow" type="button" aria-label="Témoignage précédent" onClick={previous}>←</button><div className="testimonial-dots" aria-label="Choisir un témoignage">{testimonialsData.map((item,index)=><button key={item.author+index} className={`testimonial-dot ${index===activeIndex?"is-active":""}`} type="button" aria-label={`Afficher le témoignage ${index+1}`} aria-current={index===activeIndex?"true":undefined} onClick={()=>setActiveIndex(index)}/>)}</div><button className="testimonial-arrow" type="button" aria-label="Témoignage suivant" onClick={next}>→</button></div>
  </div></section>;
}

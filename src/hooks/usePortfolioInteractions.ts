import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Swiper from "swiper";
import type { SwiperOptions } from "swiper/types";
import { Autoplay, Navigation, Pagination, A11y, Keyboard } from "swiper/modules";
gsap.registerPlugin(ScrollTrigger);
const reduced=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function setupSwiper(container:HTMLElement,selector:string,options:SwiperOptions){
 const slides=Array.from(container.querySelectorAll<HTMLElement>(selector));
 if(!slides.length)return null;
 let wrapper=container.querySelector<HTMLElement>(":scope > .swiper-wrapper");
 if(!wrapper){wrapper=document.createElement("div");wrapper.className="swiper-wrapper";slides.forEach(slide=>{slide.classList.add("swiper-slide");wrapper!.append(slide);});container.prepend(wrapper);}
 container.classList.add("swiper");
 return new Swiper(container,options);
}
export function usePortfolioInteractions(){
 useEffect(()=>{
  const cleanups:Array<()=>void>=[];
  const toggle=document.getElementById("nav-toggle"),close=document.getElementById("nav-close"),sidebar=document.getElementById("mobile-sidebar"),overlay=document.getElementById("nav-overlay");
  let previousOverflow="";
  const open=()=>{if(!sidebar||!toggle||!overlay||sidebar.classList.contains("is-open"))return;previousOverflow=document.body.style.overflow;sidebar.classList.add("is-open");overlay.classList.add("is-visible");toggle.setAttribute("aria-expanded","true");sidebar.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";close?.focus();};
  const shut=()=>{if(!sidebar||!toggle||!overlay||!sidebar.classList.contains("is-open"))return;sidebar.classList.remove("is-open");overlay.classList.remove("is-visible");toggle.setAttribute("aria-expanded","false");sidebar.setAttribute("aria-hidden","true");document.body.style.overflow=previousOverflow;};
  const closeAndFocus=()=>{shut();toggle?.focus();};
  const esc=(e:KeyboardEvent)=>{if(e.key==="Escape")closeAndFocus();};
  const resize=()=>{if(window.innerWidth>900)closeAndFocus();};
  const mobileLinks=Array.from(sidebar?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')??[]);
  toggle?.addEventListener("click",open);close?.addEventListener("click",closeAndFocus);overlay?.addEventListener("click",closeAndFocus);
  mobileLinks.forEach(link=>link.addEventListener("click",shut));
  document.addEventListener("keydown",esc);window.addEventListener("resize",resize);
  cleanups.push(()=>{toggle?.removeEventListener("click",open);close?.removeEventListener("click",closeAndFocus);overlay?.removeEventListener("click",closeAndFocus);mobileLinks.forEach(link=>link.removeEventListener("click",shut));document.removeEventListener("keydown",esc);window.removeEventListener("resize",resize);document.body.style.overflow=previousOverflow;});
  const links=Array.from(document.querySelectorAll<HTMLAnchorElement>('.desktop-nav a[href^="#"],.mobile-sidebar__nav a[href^="#"]'));
  const targets=links.map(a=>document.querySelector<HTMLElement>(a.hash)).filter((x):x is HTMLElement=>!!x);
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;links.forEach(a=>{const active=a.hash==="#"+entry.target.id;a.classList.toggle("is-active",active);if(active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});}),{rootMargin:"-35% 0px -55% 0px"});
  targets.forEach(t=>observer.observe(t));cleanups.push(()=>observer.disconnect());
  const project= document.querySelector<HTMLElement>(".project-carousel");
  const projects=project?setupSwiper(project,"[data-project-slide]",{modules:[Autoplay,Navigation,Pagination,A11y,Keyboard],slidesPerView:1,loop:true,speed:650,grabCursor:true,keyboard:{enabled:true},autoplay:reduced()?false:{delay:6000,disableOnInteraction:false,pauseOnMouseEnter:true},navigation:{prevEl:"#project-prev",nextEl:"#project-next"},pagination:{el:".project-dots",clickable:true,bulletClass:"project-dot",bulletActiveClass:"is-active",renderBullet:(i,c)=>`<button class="${c}" type="button" aria-label="Afficher le projet ${i+1}"></button>`}}):null;
  const stage=document.getElementById("testimonial-stage");
  const testimonials=stage?setupSwiper(stage,".testimonial-card",{modules:[Autoplay,Navigation,Pagination,A11y,Keyboard],slidesPerView:1,loop:true,speed:650,grabCursor:true,keyboard:{enabled:true},autoplay:reduced()?false:{delay:5500,disableOnInteraction:false,pauseOnMouseEnter:true},navigation:{prevEl:"#testimonial-prev",nextEl:"#testimonial-next"},pagination:{el:"#testimonial-dots",clickable:true,bulletClass:"testimonial-dot",bulletActiveClass:"is-active",renderBullet:(i,c)=>`<button class="${c}" type="button" aria-label="Afficher le témoignage ${i+1}"></button>`}}):null;
  cleanups.push(()=>{projects?.destroy(true,true);testimonials?.destroy(true,true);});
  const form=document.getElementById("contact-form") as HTMLFormElement|null,error=document.getElementById("contact-error");
  const email="vzoungla@gmail.com",whatsapp="2290148629944";
  const emailLink=document.getElementById("contact-email-link") as HTMLAnchorElement|null,emailText=document.getElementById("contact-email-text"),waLink=document.getElementById("contact-whatsapp-link") as HTMLAnchorElement|null,phoneText=document.getElementById("contact-phone-text");
  if(emailLink&&emailText){emailLink.href="mailto:"+email;emailText.textContent=email;}
  if(waLink&&phoneText){waLink.href="https://wa.me/"+whatsapp;phoneText.textContent="Discutons directement sur WhatsApp";}
  const submit=(event:Event)=>{event.preventDefault();if(!form)return;const data=new FormData(form);const name=String(data.get("name")??"").trim(),mail=String(data.get("email")??"").trim(),service=String(data.get("service")??"").trim(),message=String(data.get("message")??"").trim();if(!name||!mail||!service||!message){if(error){error.textContent="Veuillez remplir tous les champs.";error.classList.remove("hidden");}return;}if(!/^\d{8,15}$/.test(whatsapp)){if(error){error.textContent="Le numéro WhatsApp doit être configuré.";error.classList.remove("hidden");}return;}if(error){error.textContent="";error.classList.add("hidden");}const text=`Bonjour Julio !\n\nJe souhaite discuter d'un projet avec vous.\n\n👤 Nom : ${name}\n📧 E-mail : ${mail}\n💼 Type de projet : ${service}\n\n📝 Présentation de mon projet :\n${message}\n\nJe reste disponible pour échanger avec vous.`;window.open("https://wa.me/"+whatsapp+"?text="+encodeURIComponent(text),"_blank","noopener,noreferrer");};
  form?.addEventListener("submit",submit);cleanups.push(()=>form?.removeEventListener("submit",submit));
  const back=document.querySelector<HTMLButtonElement>(".back-to-top"),scroll=()=>back?.classList.toggle("is-visible",window.scrollY>350);
  const toTop=()=>window.scrollTo({top:0,behavior:reduced()?"auto":"smooth"});window.addEventListener("scroll",scroll,{passive:true});back?.addEventListener("click",toTop);scroll();cleanups.push(()=>window.removeEventListener("scroll",scroll));
  if(!reduced()){
   const reveal=(selector:string,trigger:string,stagger=.08)=>{const nodes=gsap.utils.toArray<HTMLElement>(selector);if(nodes.length)gsap.from(nodes,{autoAlpha:0,y:28,duration:.75,stagger,ease:"power3.out",immediateRender:false,scrollTrigger:{trigger,start:"top 82%",once:true}});};
   gsap.from(".hero__identity,.hero__title,.hero__description,.hero__actions",{autoAlpha:0,y:28,duration:.8,stagger:.13,ease:"power3.out",delay:.12});
   gsap.from(".hero__portrait",{autoAlpha:0,x:36,duration:1.1,ease:"power2.out",delay:.2});
   reveal(".site-header__inner > *",".site-header",.07);reveal(".expertise-copy > *, .expertise-panel","#about");reveal(".services-heading,.services-side > *, .service-tile","#services",.1);reveal(".pricing-header > *, .pricing-card","#pricing",.12);reveal(".process-heading,.process-row","#process",.12);reveal(".projects-header,.project-slide,.projects-bottom","#projects",.1);reveal(".testimonials-heading > *, .testimonial-card","#testimonials",.1);reveal("#faq > div > *","#faq",.1);reveal("#contact > div > *","#contact",.1);reveal(".footer-container > *, .footer-bottom",".portfolio-footer",.08);ScrollTrigger.refresh();
  }
  return()=>cleanups.forEach(fn=>fn());
 },[]);
}

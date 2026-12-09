import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function usePortfolioInteractions() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      if (reduceMotion) return;
      gsap.fromTo(".hero-animate",{opacity:0,y:22},{opacity:1,y:0,duration:.8,stagger:.12,ease:"power3.out"});
      gsap.fromTo(".hero__portrait",{opacity:0,x:35},{opacity:1,x:0,duration:1.1,ease:"power2.out"});
      const reveal=(targets:string,trigger:string)=>gsap.fromTo(targets,{opacity:0,y:28},{opacity:1,y:0,duration:.7,stagger:.12,ease:"power2.out",scrollTrigger:{trigger,start:"top 78%",once:true}});
      reveal("#about .expertise-copy, #about .expertise-panel","#about");
      reveal("#services .services-heading, #services .services-side, #services .service-tile","#services");
      reveal("#pricing .pricing-card","#pricing");
      reveal("#process .process-heading, #process .process-row","#process");
      reveal("#projects .projects-header, #projects .project-slide","#projects");
      reveal("#testimonials .testimonials-heading, #testimonials .testimonial-card","#testimonials");
      reveal("#contact > div > div","#contact");
    });
    const observer=new IntersectionObserver((entries)=>{
      entries.forEach((entry)=>{
        if(!entry.isIntersecting)return;
        const href="#"+entry.target.id;
        document.querySelectorAll(".desktop-nav__link, .mobile-nav-link").forEach((link)=>link.classList.toggle("is-active",link.getAttribute("href")===href));
      });
    },{rootMargin:"-35% 0px -55% 0px"});
    document.querySelectorAll("main section[id]").forEach((section)=>observer.observe(section));
    return ()=>{observer.disconnect();context.revert();};
  },[]);
}

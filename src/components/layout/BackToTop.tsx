import { useEffect,useState } from "react";
export default function BackToTop(){
  const [visible,setVisible]=useState(false);
  useEffect(()=>{const update=()=>setVisible(window.scrollY>350);update();window.addEventListener("scroll",update,{passive:true});return()=>window.removeEventListener("scroll",update);},[]);
  return <button className={`back-to-top ${visible?"is-visible":""}`} type="button" aria-label="Retourner en haut de la page" title="Retour en haut" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})} aria-hidden={!visible} tabIndex={visible?0:-1}><i className="fa-solid fa-arrow-up" aria-hidden="true"/></button>;
}

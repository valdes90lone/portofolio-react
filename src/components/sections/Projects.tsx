import { useEffect, useRef, useState } from "react";
import { projectsData } from "../../data/data";
export default function Projects() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const start = useRef<{x:number;y:number}|null>(null);
  const count = projectsData.projects.length;
  const change = (index:number) => setActive((index+count)%count);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((value)=>(value+1)%count), 6500);
    return () => window.clearInterval(timer);
  }, [paused,count]);
  return <section className="projects-section" id="projects" aria-label="Mes projets récents">
    <div className="projects-container">
      <header className="projects-header"><div className="projects-heading"><p className="section-kicker"><span />{projectsData.eyebrow}</p><h2 className="projects-title">{projectsData.title}<br /><span>{projectsData.accent}</span></h2></div><p className="projects-intro">{projectsData.description}</p></header>
      <div className="project-carousel" aria-roledescription="carrousel" aria-label="Sélection de trois projets" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocus={()=>setPaused(true)} onBlur={(event)=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null))setPaused(false);}} onPointerDown={(event)=>{if((event.target as HTMLElement).closest("a,button"))return;start.current={x:event.clientX,y:event.clientY};}} onPointerUp={(event)=>{if(!start.current)return;const dx=event.clientX-start.current.x;const dy=event.clientY-start.current.y;start.current=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.2)change(active+(dx<0?1:-1));}}>
        {projectsData.projects.map((project,index)=><article key={project.id} data-project-slide={index} aria-hidden={index!==active} className={`project-slide ${index===active?"is-active":""}`}><a className="project-slide__visual" href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Voir le projet ${project.title}`}><img src={project.image} alt={project.imageAlt} loading="lazy" /><span className="project-visual-arrow"><i className="fa-solid fa-arrow-up-right-from-square" /></span></a>
          <div className="project-slide__content"><div className="project-meta"><span className="project-category">{project.category}</span><span className="project-index">{project.number} — 03</span></div><h3>{project.title}<br /><span>{project.accent}</span></h3><p>{project.description}</p><div className="project-technologies">{project.technologies.map((tech)=><span key={tech}>{tech}</span>)}</div><div className="project-slide__actions"><a className="project-live-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Voir le projet <i className="fa-solid fa-arrow-up-right-from-square" /></a><a className="project-github-link" href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`Voir le dépôt GitHub de ${project.title}`}><i className="fa-brands fa-github" /></a></div></div>
        </article>)}
        <div className="project-carousel-controls"><button className="project-arrow" type="button" aria-label="Projet précédent" onClick={()=>change(active-1)}><i className="fa-solid fa-arrow-left" /></button><div className="project-dots" aria-label="Choisir un projet">{projectsData.projects.map((project,index)=><button key={project.id} className={`project-dot ${index===active?"is-active":""}`} type="button" aria-label={`Afficher le projet ${index+1}`} aria-current={index===active?"true":undefined} onClick={()=>change(index)} />)}</div><button className="project-arrow" type="button" aria-label="Projet suivant" onClick={()=>change(active+1)}><i className="fa-solid fa-arrow-right" /></button></div>
      </div>
    </div>
  </section>;
}

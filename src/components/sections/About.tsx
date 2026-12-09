import { expertiseData } from "../../data/data";
export default function About() {
  return <section className="page-section about expertise-section" id="about" aria-label="Mon expertise en quelques mots">
    <div className="expertise-shell">
      <div className="expertise-copy">
        <p className="section-kicker"><span />{expertiseData.eyebrow}</p>
        <h2 className="expertise-title">{expertiseData.title}<br /><span>{expertiseData.accent}</span></h2>
        <p className="expertise-lead">{expertiseData.lead}</p><p className="expertise-description">{expertiseData.description}</p>
        <div className="expertise-facts">{expertiseData.facts.map((fact,index)=><div key={fact}><strong>{String(index+1).padStart(2,"0")}</strong><span>{fact}</span></div>)}</div>
      </div>
      <div className="expertise-panel">
        <div className="expertise-panel__heading"><span>MON UNIVERS TECHNIQUE</span><i className="fa-solid fa-code" /></div>
        <div className="expertise-tech-grid">{expertiseData.technologies.map((tech)=><article className="expertise-tech" key={tech.title}><i className={`${["fa-html5","fa-js","fa-react","fa-git-alt"].includes(tech.icon)?"fa-brands":"fa-solid"} ${tech.icon}`} /><div><h3>{tech.title}</h3><p>{tech.description}</p></div></article>)}</div>
        <div className="expertise-services"><span>MES DOMAINES D'INTERVENTION</span><div>{expertiseData.fields.map((field)=><b key={field}>{field}</b>)}</div></div>
      </div>
    </div>
  </section>;
}

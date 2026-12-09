import { processData } from "../../data/data";
export default function Process() {
  return <section className="process-section" id="process" aria-label="Mon processus de travail">
    <div className="process-panel"><header className="process-heading"><p className="section-kicker"><span />{processData.eyebrow}</p><h2>{processData.title}<br /><span>{processData.accent}</span></h2><p>{processData.description}</p></header>
      <div className="process-timeline">{processData.steps.map((step,index)=><article key={step.number} className={`process-row ${index%2===0 ? "process-row--left" : "process-row--right"}`}><div className="process-step-icon"><i className={`${index===0?"fa-regular":"fa-solid"} ${step.icon}`} /></div><span className="process-step-number">{step.number}</span><div className="process-step-copy"><span>{step.eyebrow}</span><h3>{step.title}</h3><p>{step.description}</p></div></article>)}</div>
      <a href="#contact" className="process-cta">Parlons de votre projet <i className="fa-solid fa-arrow-up-right-from-square" /></a>
    </div>
  </section>;
}

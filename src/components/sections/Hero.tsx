import { heroData } from "../../data/data";
export default function Hero() {
  return <section className="page-section hero" id="hero" aria-label="Présentation">
    <img className="fixed -z-2 top-0 -right-20 h-full object-cover hero__portrait" src={heroData.portrait} alt="Portrait de Julio avec son ordinateur" fetchPriority="high" />
    <div className="hero__intro">
      <div className="hero__identity hero-animate" aria-label="Identité professionnelle">
        <span className="badge badge-outline hero__badge hero__badge--name">{heroData.name}</span>
        <span className="badge hero__badge hero__badge--role">{heroData.role}</span>
        <span className="hero__availability"><span className="status status-success" /><span>Disponible pour échanger</span></span>
      </div>
      <h1 className="hero__title">{heroData.title}<span className="hero__title-accent">{heroData.accent}</span>{heroData.ending}</h1>
      <p className="hero__description hero-animate">{heroData.description}</p>
      <div className="hero__actions hero-animate">
        <a href={heroData.primaryAction.href} className="btn hero__button hero__button--primary">{heroData.primaryAction.label}<svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3.5 10.5 10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
        <a href={heroData.secondaryAction.href} className="btn hero__button hero__button--secondary">{heroData.secondaryAction.label}</a>
      </div>
    </div>
  </section>;
}

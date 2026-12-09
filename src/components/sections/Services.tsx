import { servicesData } from "../../data/data";
export default function Services() {
  return <section className="services-section" id="services" aria-label="Mes services">
    <div className="services-layout">
      <div className="services-heading"><p className="section-kicker"><span />{servicesData.eyebrow}</p><h2 className="services-title">MES <span>SERVICES.</span></h2></div>
      <div className="services-content">
        <div className="services-side"><p className="services-side__text">{servicesData.description}</p>
          <div className="services-points">{servicesData.benefits.map((benefit,index)=><span key={benefit}><i className={["fa-solid fa-wand-magic-sparkles","fa-solid fa-mobile-screen-button","fa-solid fa-gauge-high"][index]} />{benefit}</span>)}</div>
          <div className="services-tools"><i className="fa-brands fa-figma" /><i className="fa-brands fa-html5" /><i className="fa-brands fa-js" /><i className="fa-brands fa-react" /></div>
        </div>
        <div className="services-board"><div className="services-board__grid">{servicesData.services.map((service)=><article key={service.id} className={`service-tile ${"featured" in service && service.featured ? "service-tile--featured" : ""}`}><i className={`fa-solid ${service.icon}`} /><span>{service.number}</span><h3>{service.title}</h3><p>{service.description}</p><a href="#contact">En savoir plus <i className="fa-solid fa-arrow-right" /></a></article>)}</div></div>
      </div>
    </div>
  </section>;
}

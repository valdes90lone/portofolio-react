import { pricingData } from "../../data/data";
export default function Pricing() {
  return <section className="page-section pricing-section" id="pricing" aria-label="Mes offres et tarifs">
    <div className="pricing-header"><p className="pricing-eyebrow">{pricingData.eyebrow}</p><h2 className="pricing-title">{pricingData.title} <span>{pricingData.accent}</span></h2><p className="pricing-description">{pricingData.description}</p></div>
    <div className="pricing-grid">{pricingData.offers.map((offer)=><article key={offer.id} className={`pricing-card ${offer.featured ? "pricing-card--featured" : "quote" in offer && offer.quote ? "pricing-card--custom" : "pricing-card--basic"}`}>
      {"popular" in offer && offer.popular && <div className="pricing-popular">{offer.popular}</div>}
      <div className="pricing-card__top"><span className="pricing-number">{offer.number}</span><h3 className="pricing-name">{offer.name}</h3><p className="pricing-summary">{offer.summary}</p></div>
      <div className={`pricing-price ${"quote" in offer && offer.quote ? "pricing-price--quote" : ""}`}><span className="pricing-amount">{offer.amount}</span>{offer.currency && <span className="pricing-currency">{offer.currency}</span>}</div>
      <p className="pricing-price-note">{offer.note}</p><div className="pricing-divider" /><p className="pricing-features-title">{offer.featuresTitle}</p>
      <ul className="pricing-features">{offer.features.map((feature)=><li key={feature}>{feature}</li>)}</ul>
      <a href="#contact" className={`pricing-button ${offer.featured ? "pricing-button--featured" : ""}`}>Engager une discussion <span aria-hidden="true">↗</span></a>
    </article>)}</div>
    <p className="pricing-note mt-10">{pricingData.note}</p>
  </section>;
}

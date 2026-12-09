import { footerData, contactData } from "../../data/data";
export default function Footer() {
  return <footer className="portfolio-footer"><div className="footer-container">
    <div className="footer-brand"><a href="#hero" className="footer-logo">JULIO<span>.</span></a><p className="footer-description">{footerData.description}</p><p className="footer-location"><i className="fa-solid fa-location-dot" />{contactData.location}</p></div>
    <div className="footer-column"><h2 className="footer-heading">SERVICES</h2><ul className="footer-links">{footerData.serviceLinks.map((link)=><li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul></div>
    <div className="footer-column"><h2 className="footer-heading">NAVIGATION</h2><ul className="footer-links">{footerData.navigationLinks.map((link)=><li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul></div>
    <div className="footer-column footer-contact"><h2 className="footer-heading">CONTACT</h2><ul className="footer-links"><li><a href={`mailto:${contactData.email}`}>Email</a></li><li><a href="#contact">Discuter d'un projet</a></li><li><span>{contactData.location}</span></li></ul></div>
  </div><div className="footer-bottom"><p className="footer-copyright">© <span>{new Date().getFullYear()}</span> Julio. Tous droits réservés.</p><div className="footer-socials" aria-label="Réseaux sociaux">{contactData.socials.map((social)=><a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}><i className={`fa-brands ${social.icon}`} /></a>)}</div></div></footer>;
}

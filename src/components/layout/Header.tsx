import { useState } from "react";
import { navigationData } from "../../data/data";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <a href="#hero" className="site-brand" aria-label="Julio ZOUNGLA - Accueil">
            <span className="site-brand__mark">JZ</span>
            <span className="site-brand__name">Julio <span>ZOUNGLA</span></span>
          </a>
          <nav className="desktop-nav" aria-label="Navigation principale">
            {navigationData.filter((item) => item.href !== "#contact").map((item) => (
              <a key={item.href} href={item.href} className="desktop-nav__link" aria-label={item.label} title={item.label}>
                <i className={`fa-solid ${item.icon}`} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <a href="#contact" className="site-header__cta"><i className="fa-regular fa-paper-plane" aria-hidden="true" />Parlons de votre projet <span>↗</span></a>
          <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen} aria-controls="mobile-sidebar" onClick={() => setMenuOpen((open) => !open)}>
            <span /><span />
          </button>
        </div>
      </header>
      <button className={`sidebar-overlay ${menuOpen ? "is-visible" : ""}`} type="button" aria-label="Fermer le menu" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu} />
      <aside className={`mobile-sidebar ${menuOpen ? "is-open" : ""}`} id="mobile-sidebar" aria-label="Menu de navigation" aria-hidden={!menuOpen}>
        <div className="mobile-sidebar__header">
          <span className="site-brand__mark">JZ</span>
          <button className="mobile-sidebar__close" type="button" aria-label="Fermer le menu" onClick={closeMenu}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m18 6-12 12M6 6l12 12" /></svg></button>
        </div>
        <div className="mobile-sidebar__content">
          <span className="mobile-sidebar__eyebrow">NAVIGATION</span>
          <nav className="mobile-sidebar__nav" aria-label="Navigation mobile">
            {navigationData.map((item) => <a key={item.href} href={item.href} className="mobile-nav-link" onClick={closeMenu}><i className={`fa-solid ${item.icon}`} aria-hidden="true" />{item.label}</a>)}
          </nav>
        </div>
        <div className="mobile-sidebar__footer">
          <p>UN PROJET EN TÊTE ?</p>
          <a href="#contact" className="site-header__cta" onClick={closeMenu}><i className="fa-regular fa-paper-plane" aria-hidden="true" />Parlons de votre projet <span>↗</span></a>
          <span className="mobile-sidebar__signature">JULIO ZOUNGLA · DÉVELOPPEUR WEB</span>
        </div>
      </aside>
    </>
  );
}

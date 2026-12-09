import Portfolio from "./Portfolio";
import { usePortfolioInteractions } from "./hooks/usePortfolioInteractions";
function BackToTop(){return <button className="back-to-top" type="button" aria-label="Retourner en haut de la page" title="Retour en haut"><i className="fa-solid fa-arrow-up" aria-hidden="true"/></button>;}
export default function App(){usePortfolioInteractions();return <><Portfolio/><BackToTop/></>;}

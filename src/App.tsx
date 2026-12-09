import Portfolio from "./Portfolio";
import BackToTop from "./components/layout/BackToTop";
import { usePortfolioInteractions } from "./hooks/usePortfolioInteractions";
export default function App(){usePortfolioInteractions();return <><Portfolio/><BackToTop/></>;}

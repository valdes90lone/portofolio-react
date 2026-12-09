import Header from "./components/layout/Header";
import BackToTop from "./components/layout/BackToTop";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import Pricing from "./components/sections/Pricing";
import Process from "./components/sections/Process";
import Projects from "./components/sections/Projects";
import Testimonials from "./components/sections/Testimonials";
import FAQ from "./components/sections/FAQ";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";
import { usePortfolioInteractions } from "./hooks/usePortfolioInteractions";

export default function App() {
  usePortfolioInteractions();
  return <>
    <Header />
    <main>
      <Hero /><About /><Services /><Pricing /><Process /><Projects />
      <Testimonials /><FAQ /><Contact />
    </main>
    <Footer />
    <BackToTop />
  </>;
}

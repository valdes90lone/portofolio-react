import parse from "html-react-parser";
import rawMarkup from "./content/portfolio.html?raw";

// Normalise les fins de ligne avant l'analyse du HTML.
const markup = rawMarkup.replace(/\r\n?/g, "\n");

// On conserve les éléments HTML d'origine (header, sections, footer).
// Les remplacer par des fragments React supprimait leurs classes et leurs IDs,
// ce qui empêchait les scripts et animations de retrouver ces éléments.
export default function Portfolio() {
  return <>{parse(markup)}</>;
}

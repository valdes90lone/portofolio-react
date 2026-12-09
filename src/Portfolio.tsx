import parse from "html-react-parser";
import type { HTMLReactParserOptions } from "html-react-parser";
import type { DOMNode } from "html-react-parser";
import rawMarkup from "./content/portfolio.html?raw";
import { Testimonials } from "./components/sections";

const markup = rawMarkup.replace(/\r\n?/g, "\n");

const options: HTMLReactParserOptions = {
  replace(node: DOMNode) {
    if (node.type !== "tag") return;
    const element = node as unknown as { name: string; attribs: Record<string, string> };
    if (element.name === "section" && element.attribs.id === "testimonials") {
      return <Testimonials />;
    }
  },
};

export default function Portfolio() {
  return <>{parse(markup, options)}</>;
}

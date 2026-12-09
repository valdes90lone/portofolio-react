import React from "react";
import parse, { domToReact } from "html-react-parser";
import type { HTMLReactParserOptions } from "html-react-parser";
import rawMarkup from "./content/portfolio.html?raw";

// Git peut convertir les fins de ligne en CRLF sous Windows.
// html-react-parser interprète mal ces caractères dans certains cas.
const markup = rawMarkup.replace(/\r\n?/g, "\n");
import { Header, MobileSidebar, Hero, About, Services, Pricing, Process, Projects, Testimonials, FAQ, Contact, Footer } from "./components/sections";

type SectionProps = { children?: React.ReactNode };
const sectionMap:Record<string,React.ComponentType<SectionProps>>={
 "site-header":Header,"mobile-sidebar":MobileSidebar,"hero":Hero,"expertise-section":About,
 "services-section":Services,"pricing-section":Pricing,"process-section":Process,
 "projects-section":Projects,"testimonials-section":Testimonials,"faq":FAQ,"contact":Contact,"portfolio-footer":Footer
};
function renderPortfolio(){
 const options:HTMLReactParserOptions={replace(node){
  if(node.type!=="tag") return;
  const el=node as unknown as {attribs:Record<string,string>;children:Parameters<typeof domToReact>[0]};
  const classes=(el.attribs.class??"").split(/\s+/);
  const key=classes.find(name=>name in sectionMap)??(el.attribs.id&&el.attribs.id in sectionMap?el.attribs.id:undefined);
  if(!key)return;
  const Component=sectionMap[key];
  return React.createElement(Component,{key:el.attribs.id??key},domToReact(el.children,options));
 }};
 return parse(markup,options);
}
export default function Portfolio(){return <>{renderPortfolio()}</>;}

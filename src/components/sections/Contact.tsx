import { useState, type FormEvent } from "react";
import { contactData } from "../../data/data";
type ContactForm = { name:string; email:string; service:string; message:string };
const initialForm:ContactForm={name:"",email:"",service:"",message:""};
export default function Contact() {
  const [form,setForm]=useState<ContactForm>(initialForm);
  const [error,setError]=useState("");
  const update=(field:keyof ContactForm,value:string)=>setForm((current)=>({...current,[field]:value}));
  const submit=(event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault();setError("");
    const name=form.name.trim(),email=form.email.trim(),message=form.message.trim();
    if(!name||!email||!form.service||!message){setError("Veuillez remplir tous les champs.");return;}
    if(!/^\d{8,15}$/.test(contactData.whatsapp)){setError("Le numéro WhatsApp doit être configuré dans src/data/data.ts.");return;}
    const whatsappMessage=`Bonjour Julio !\n\nJe souhaite discuter d'un projet avec vous.\n\n👤 Nom : ${name}\n📧 E-mail : ${email}\n💼 Type de projet : ${form.service}\n\n📝 Présentation de mon projet :\n${message}\n\nJe reste disponible pour échanger avec vous.`;
    window.open(`https://wa.me/${contactData.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`,"_blank","noopener,noreferrer");
  };
  return <section id="contact" className="relative overflow-hidden bg-[#101729] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
    <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
      <div className="text-white"><span className="mb-6 inline-flex items-center gap-2 text-xs font-bold tracking-[.18em] text-[#d5ff32]"><span className="h-2 w-2 rounded-full bg-[#d5ff32] shadow-[0_0_12px_#d5ff32]" />PARLONS DE VOTRE PROJET</span>
        <h2 className="max-w-xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl xl:text-6xl">Transformons vos idées en <span className="text-[#d5ff32]">projets web concrets.</span></h2>
        <p className="mt-7 max-w-lg text-base leading-8 text-gray-300">Vous avez une activité à développer, un site à créer ou une idée à concrétiser ? Parlons de vos objectifs et voyons comment je peux vous accompagner.</p>
        <div className="my-10 space-y-6 border-y border-white/15 py-8">
          <a id="contact-email-link" href={`mailto:${contactData.email}`} className="group flex items-center gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white transition group-hover:bg-[#d5ff32] group-hover:text-[#101729]"><i className="fa-regular fa-envelope" /></span><span className="flex flex-col gap-1"><span className="text-sm font-semibold text-white">Mon adresse e-mail</span><span id="contact-email-text" className="text-sm text-gray-300 transition group-hover:text-[#d5ff32]">{contactData.email}</span></span></a>
          <a id="contact-whatsapp-link" href={`https://wa.me/${contactData.whatsapp}`} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-500/15 text-green-400 transition group-hover:bg-green-500 group-hover:text-white"><i className="fa-brands fa-whatsapp" /></span><span className="flex flex-col gap-1"><span className="text-sm font-semibold text-white">Contact WhatsApp</span><span id="contact-phone-text" className="text-sm text-gray-300 transition group-hover:text-green-400">{contactData.phoneLabel}</span></span></a>
          <div className="flex items-center gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white"><i className="fa-solid fa-globe" /></span><span className="flex flex-col gap-1"><span className="text-sm font-semibold text-white">Collaboration à distance</span><span className="text-sm text-gray-300">Échanges et projets partout dans le monde</span></span></div>
        </div>
        <div><p className="mb-4 text-xs font-semibold tracking-wider text-gray-400">RETROUVONS-NOUS ET ÉCHANGEONS</p><div className="flex gap-3">{contactData.socials.map((social)=><a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 text-gray-300 transition hover:border-[#d5ff32] hover:bg-[#d5ff32] hover:text-[#101729]"><i className={`fa-brands ${social.icon}`} /></a>)}</div></div>
      </div>
      <div className="rounded-[28px] border border-white/10 bg-[#191d19] p-6 text-[#f3f5f0] shadow-2xl shadow-black/20 sm:p-9 lg:rounded-tr-[80px] lg:p-10"><span className="text-xs font-bold tracking-wider text-[#d5ff32]">PRENONS CONTACT</span><h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Parlez-moi de votre projet.</h3><p className="mt-3 text-sm leading-6 text-gray-400">Quelques informations suffisent pour commencer notre échange.</p>
        <form id="contact-form" className="mt-8 space-y-5" onSubmit={submit}>
          <div><label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-gray-200">Votre nom</label><input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Ex. : Jean Dupont" required minLength={2} value={form.name} onChange={(e)=>update("name",e.target.value)} className="w-full rounded-xl border border-white/10 bg-[#111611] px-4 py-4 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#d5ff32] focus:ring-4 focus:ring-[#d5ff32]/10" /></div>
          <div><label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-gray-200">Votre adresse e-mail</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="vous@exemple.com" required value={form.email} onChange={(e)=>update("email",e.target.value)} className="w-full rounded-xl border border-white/10 bg-[#111611] px-4 py-4 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#d5ff32] focus:ring-4 focus:ring-[#d5ff32]/10" /></div>
          <div><label htmlFor="contact-service" className="mb-2 block text-sm font-semibold text-gray-200">Quel est votre besoin ?</label><select id="contact-service" name="service" required value={form.service} onChange={(e)=>update("service",e.target.value)} className="w-full rounded-xl border border-white/10 bg-[#111611] px-4 py-4 text-sm text-gray-200 outline-none transition focus:border-[#d5ff32]"><option value="" disabled>Sélectionnez une prestation</option>{contactData.services.map((service)=><option key={service} value={service}>{service}</option>)}</select></div>
          <div><label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-gray-200">Parlez-moi de votre projet</label><textarea id="contact-message" name="message" rows={5} minLength={10} required placeholder="Présentez brièvement votre activité, votre besoin et vos objectifs..." value={form.message} onChange={(e)=>update("message",e.target.value)} className="w-full resize-y rounded-xl border border-white/10 bg-[#111611] px-4 py-4 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#d5ff32] focus:ring-4 focus:ring-[#d5ff32]/10" /></div>
          {error && <p id="contact-error" className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-300" role="alert">{error}</p>}
          <button id="contact-submit" type="submit" className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#d5ff32] px-6 py-4 text-sm font-bold text-[#101729] shadow-lg transition hover:-translate-y-0.5"><i className="fa-regular fa-paper-plane" />Envoyer mon message</button>
          <p className="text-center text-xs leading-6 text-gray-400">Votre message sera préparé dans WhatsApp avec les informations fournies. Il vous suffira de confirmer l'envoi dans l'application.</p>
        </form>
      </div>
    </div>
  </section>;
}

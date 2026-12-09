export const navigationData = [
  { href: "#hero", label: "Accueil", icon: "fa-house" },
  { href: "#about", label: "Mon expertise", icon: "fa-user-astronaut" },
  { href: "#services", label: "Services", icon: "fa-layer-group" },
  { href: "#pricing", label: "Tarifs", icon: "fa-tags" },
  { href: "#process", label: "Processus", icon: "fa-route" },
  { href: "#projects", label: "Projets", icon: "fa-folder-open" },
  { href: "#testimonials", label: "Témoignages", icon: "fa-comment-dots" },
  { href: "#contact", label: "Contact", icon: "fa-envelope" },
] as const;

export const heroData = {
  name: "JULIO ZOUNGLA",
  role: "DÉVELOPPEUR WEB",
  title: "Je crée des sites web",
  accent: "qui font avancer",
  ending: "votre activité.",
  description: "Je suis Julio ZOUNGLA, développeur web. J'accompagne les entrepreneurs et les marques dans la création de sites modernes, utiles et adaptés à leurs objectifs.",
  portrait: "https://raw.githubusercontent.com/valdes90lone/portofolio-template/main/public/assets/herome.png",
  primaryAction: { label: "Parlons de votre projet", href: "#contact" },
  secondaryAction: { label: "Voir mes réalisations", href: "#projects" },
};

export const expertiseData = {
  eyebrow: "QUI JE SUIS / CE QUE JE FAIS",
  title: "MON EXPERTISE",
  accent: "EN QUELQUES MOTS.",
  lead: "Je suis Julio, développeur web passionné par la création de solutions numériques claires, performantes et accessibles.",
  description: "De la première idée à la mise en ligne, je transforme vos besoins en expériences web cohérentes : un design soigné, une navigation simple et une base technique pensée pour évoluer.",
  facts: ["Comprendre votre besoin", "Concevoir une expérience claire", "Développer et améliorer"],
  technologies: [
    { icon: "fa-html5", title: "HTML & CSS", description: "Structures propres, interfaces et responsive design." },
    { icon: "fa-js", title: "JavaScript", description: "Interactions, logique et dynamisme côté client." },
    { icon: "fa-wind", title: "Tailwind CSS", description: "Mise en page rapide et cohérence visuelle." },
    { icon: "fa-react", title: "React", description: "Composants, hooks et interfaces réutilisables." },
    { icon: "fa-bolt", title: "GSAP & Vite", description: "Animations maîtrisées et environnement moderne." },
    { icon: "fa-git-alt", title: "Git & GitHub", description: "Suivi du code et collaboration sur les projets." },
  ],
  fields: ["Sites vitrines", "Landing pages", "Refonte web", "Interfaces web"],
};

export const servicesData = {
  eyebrow: "CE QUE JE PEUX FAIRE POUR VOUS",
  description: "Je crée des sites web qui valorisent votre activité, inspirent confiance et transforment vos visiteurs en contacts. De la landing page à la refonte complète, chaque solution est conçue pour servir vos objectifs.",
  benefits: ["Design clair & moderne", "Adapté à tous les écrans", "Rapide et bien structuré"],
  services: [
    { id: "showcase", number: "01 / CRÉATION", icon: "fa-window-maximize", title: "Sites vitrines", description: "Présentez votre entreprise avec un site professionnel, clair et responsive.", featured: true },
    { id: "landing", number: "02 / CONVERSION", icon: "fa-bullseye", title: "Landing pages", description: "Une page ciblée pour mettre en avant une offre et encourager l'action." },
    { id: "redesign", number: "03 / MODERNISATION", icon: "fa-arrows-rotate", title: "Refonte web", description: "Améliorez l'apparence, la lisibilité et l'expérience de votre site existant." },
    { id: "interface", number: "04 / INTERFACES", icon: "fa-laptop-code", title: "Interfaces web", description: "Des interfaces interactives et des fonctionnalités adaptées à vos besoins." },
  ],
};

export const pricingData = {
  eyebrow: "INVESTISSEZ DANS VOTRE PRÉSENCE EN LIGNE",
  title: "MES OFFRES",
  accent: "& TARIFS.",
  description: "Des solutions adaptées à vos besoins pour donner vie à vos projets numériques.",
  note: "Chaque projet est unique. Les tarifs définitifs sont établis après discussion de vos besoins.",
  offers: [
    { id: "landing", number: "01 / OFFRE", name: "Landing Page", summary: "Une page conçue pour présenter votre offre et inciter vos visiteurs à passer à l'action.", amount: "150 000", currency: "FCFA", note: "À partir de", featuresTitle: "CE QUI EST INCLUS", features: ["Design moderne et responsive", "Présentation de votre offre", "Sections orientées conversion", "Boutons d'action et contact", "Optimisation SEO de base"], featured: false },
    { id: "showcase", number: "02 / OFFRE", name: "Site vitrine", summary: "Un site professionnel pour présenter votre activité, valoriser votre image et développer votre présence en ligne.", amount: "250 000", currency: "FCFA", note: "À partir de", featuresTitle: "CE QUI EST INCLUS", features: ["Design personnalisé et responsive", "Présentation de votre entreprise", "Plusieurs pages selon vos besoins", "Formulaire de contact", "Optimisation SEO de base", "Intégration des réseaux sociaux"], featured: true, popular: "LE PLUS DEMANDÉ" },
    { id: "app", number: "03 / OFFRE", name: "Application web", summary: "Une solution interactive et personnalisée pour répondre à des besoins spécifiques.", amount: "Sur devis", currency: "", note: "Selon la complexité du projet", featuresTitle: "SELON VOTRE PROJET", features: ["Interface interactive", "Fonctionnalités personnalisées", "Formulaires et gestion des données", "Tableaux de bord", "Développement évolutif"], featured: false, quote: true },
  ],
};

export const processData = {
  eyebrow: "04 / PROCESSUS",
  title: "Comment nous allons",
  accent: "travailler ensemble.",
  description: "Une méthode simple et transparente pour faire avancer votre projet, étape après étape.",
  steps: [
    { number: "01", icon: "fa-comments", eyebrow: "ÉCOUTER & COMPRENDRE", title: "Échange & cadrage", description: "Nous faisons le point sur votre activité, vos objectifs, votre public et les fonctionnalités attendues." },
    { number: "02", icon: "fa-pen-ruler", eyebrow: "IMAGINER LA SOLUTION", title: "Conception", description: "Je définis la structure des pages, l'organisation des contenus et la direction visuelle." },
    { number: "03", icon: "fa-code", eyebrow: "DONNER VIE AU PROJET", title: "Développement", description: "Je construis les interfaces, intègre les contenus et rends le site fluide sur mobile comme sur ordinateur." },
    { number: "04", icon: "fa-rocket", eyebrow: "FINALISER & LANCER", title: "Tests & livraison", description: "Nous vérifions les détails, corrigeons les derniers points et préparons la mise en ligne." },
  ],
};

export const projectsData = {
  eyebrow: "05 / CASE STUDIES",
  title: "DES PROJETS.",
  accent: "DES SOLUTIONS.",
  description: "Trois projets qui illustrent ma manière de transformer des besoins concrets en expériences web soignées et fonctionnelles.",
  projects: [
    { id: "antipas", number: "01", category: "01 / SITE VITRINE", title: "Portfolio professionnel", accent: "Antipas OKE", description: "Un portfolio élégant pour un rédacteur publicitaire indépendant : présenter ses services, mettre en valeur ses réalisations et simplifier la prise de contact.", image: "https://raw.githubusercontent.com/valdes90lone/portofolio-template/main/public/assets/projects/antipas-preview.png", imageAlt: "Aperçu du portfolio professionnel Antipas OKE", technologies: ["React", "Tailwind CSS", "Responsive"], liveUrl: "https://antipasoke.vercel.app/", githubUrl: "https://github.com/valdes90lone/portofolio-antipas" },
    { id: "barbershop", number: "02", category: "02 / SITE WEB", title: "Barbershop", accent: "Expérience salon", description: "Une interface immersive pour un salon de coiffure, avec une attention portée à la présentation des services, au responsive design et aux animations.", image: "https://raw.githubusercontent.com/valdes90lone/portofolio-template/main/public/assets/projects/barbershop-preview.png", imageAlt: "Aperçu du site web Barbershop", technologies: ["HTML", "Tailwind CSS", "JavaScript", "GSAP"], liveUrl: "https://sitebarbershop.vercel.app/", githubUrl: "https://github.com/valdes90lone/babershop-tailwind" },
    { id: "refuge", number: "03", category: "03 / SITE VITRINE", title: "Le Refuge", accent: "Hospitalité & découverte", description: "Un site vitrine qui met en scène l'ambiance du lieu, ses espaces, ses spécialités et les informations utiles pour préparer une visite.", image: "https://raw.githubusercontent.com/valdes90lone/portofolio-template/main/public/assets/projects/refuge-preview.png", imageAlt: "Aperçu du site Le Refuge", technologies: ["HTML", "CSS", "JavaScript"], liveUrl: "https://barlerefuge.vercel.app/", githubUrl: "https://github.com/valdes90lone/le-refuge-display" },
  ],
};

export const testimonialsData = [
  { image: "https://img.magnific.com/free-photo/confident-leadership-asian-mature-businessman-hand-wear-formal-suit-hand-touch-body-part-head-thinking-posture-while-smart-smiling-look-camera-portrait-studio-shot-white-background_609648-2012.jpg", imageAlt: "Portrait du premier client", quote: "Julio a su comprendre mes besoins et créer un site professionnel qui correspond parfaitement à mon activité. Une collaboration sérieuse et agréable.", author: "Antipas OKE", role: "Rédacteur publicitaire" },
  { image: "https://img.magnific.com/free-photo/portrait-smiling-young-businesswoman-holding-eyeglasses-hand-with-laptop-desk_23-2148087220.jpg", imageAlt: "Portrait du deuxième client", quote: "Un travail soigné, une bonne communication et une vraie attention portée aux détails. Le résultat final a dépassé mes attentes.", author: "Client Exemple", role: "Entrepreneur" },
  { image: "https://img.magnific.com/free-photo/portrait-corporate-woman-working-with-laptop-smiling-looking-assertive-white-background_1258-123334.jpg", imageAlt: "Portrait du troisième client", quote: "J'ai particulièrement apprécié sa capacité à proposer des solutions et à rendre le projet simple à suivre, de la conception à la livraison.", author: "Client Exemple", role: "Responsable de projet" },
];

export const faqData = [
  { question: "Quels types de sites web peux-tu créer ?", answer: "Je conçois principalement des sites vitrines pour présenter votre activité, des landing pages pour mettre en valeur vos offres et des interfaces web adaptées à vos besoins. Chaque réalisation est pensée pour être moderne, responsive et facile à utiliser." },
  { question: "Combien coûte la création d'un site web ?", answer: "Le tarif dépend de la nature du projet, du nombre de pages, des fonctionnalités souhaitées et du niveau de personnalisation. Après avoir discuté de vos besoins, je vous propose un devis adapté à votre budget et à vos objectifs." },
  { question: "Combien de temps faut-il pour réaliser un projet ?", answer: "Le délai varie selon la complexité du projet, le nombre de pages et les fonctionnalités à intégrer. Un calendrier prévisionnel est défini ensemble avant le début du développement." },
  { question: "Je n'ai pas encore d'idée précise. Peux-tu m'accompagner ?", answer: "Bien sûr ! Nous pouvons commencer par échanger sur votre activité, vos objectifs et les personnes que vous souhaitez toucher. Je vous aiderai à clarifier votre besoin et à définir une solution adaptée à votre projet." },
  { question: "Mon site sera-t-il adapté aux téléphones et tablettes ?", answer: "Oui. Les sites que je développe sont conçus pour s'adapter aux différentes tailles d'écran : smartphones, tablettes et ordinateurs. L'expérience utilisateur reste au cœur de la conception." },
  { question: "Pourrai-je modifier mon site après sa livraison ?", answer: "Oui. Les possibilités de modification dépendent de la solution technique retenue. Nous pouvons également discuter de vos besoins d'évolution et de maintenance après la mise en ligne." },
];

export const contactData = {
  email: "vzoungla@gmail.com",
  whatsapp: "2290148629944",
  phoneLabel: "Discutons directement sur WhatsApp",
  location: "Abomey-Calavi, Bénin",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/valdes-zoungla-5458a33a8/", icon: "fa-linkedin-in" },
    { label: "GitHub", href: "https://github.com/valdes90lone", icon: "fa-github" },
    { label: "Facebook", href: "https://www.facebook.com/julio.zoungla/", icon: "fa-facebook-f" },
  ],
  services: ["Création de site vitrine", "Création de landing page", "Développement d'application web", "Refonte de site web", "Maintenance et amélioration", "Autre projet"],
};

export const footerData = {
  description: "Développeur web passionné, je conçois des sites et des interfaces modernes, responsives et utiles pour donner vie à vos projets numériques.",
  serviceLinks: [{label:"Création web",href:"#services"},{label:"Refonte web",href:"#services"},{label:"Interfaces interactives",href:"#services"},{label:"Offres & tarifs",href:"#pricing"}],
  navigationLinks: [{label:"Accueil",href:"#hero"},{label:"À propos",href:"#about"},{label:"Mes services",href:"#services"},{label:"Mon processus",href:"#process"},{label:"Tarifs",href:"#pricing"}],
};

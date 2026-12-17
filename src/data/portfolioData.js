/**
 * ────────────────────────────────────────────────────────────────
 * SOURCE UNIQUE DE VÉRITÉ DU PORTFOLIO
 * ────────────────────────────────────────────────────────────────
 * Toutes les informations "répétitives" ou amenées à changer vivent ici.
 * Les composants ne contiennent aucun texte en dur : ils reçoivent ces
 * données en props et les affichent avec .map().
 *
 * ➜ Pour mettre à jour le site (nouveau projet, nouvelle compétence,
 *   changement de coordonnées...), modifiez uniquement ce fichier.
 * ────────────────────────────────────────────────────────────────
 */

import {
  Code2,
  Smartphone,
  Palette,
  Server,
  Database,
  Layers,
  Rocket,
  Mail,
  Phone,
  MapPin,
  ShoppingCart,
  KanbanSquare,
  Braces,
  Wrench,
  PenTool,
  MonitorSmartphone,
  Globe,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "../components/ui/BrandIcons.jsx";

/* ------------------------------------------------------------------ */
/*  Identité                                                          */
/* ------------------------------------------------------------------ */

export const personalInfo = {
  name: "Ange-Cédric N'Goran",
  initials: "Drico-Dev",
  role: "Développeur Web & Mobile",
  // Entreprise fondée, affichée dans le Hero et la section À propos
  company: "Dricx Studio",
  companyRole: "fondateur",
  tagline: "Je construis des sites et applications rapides, soignés et pensés pour convertir.",
  location: "Abidjan, Côte d'Ivoire",
  // Horloge en direct du badge du Hero (fuseau IANA + ville affichée)
  timeZone: "Africa/Abidjan",
  city: "Abidjan",
  bio:
    "Fondateur de Dricx Studio et développeur web & mobile basé à Abidjan, je conçois des sites vitrines, des applications sur mesure et des outils métier (React, Tailwind CSS, Node.js) pour des restaurants, cliniques, boutiques et entreprises. Mon approche : du code propre, des interfaces rapides, et des livrables réellement fonctionnels — pas de simples maquettes.",
  email: "angecedric766@gmail.com",
  phone: "+225 01 40 58 64 40",
  // Numéro WhatsApp au format international, chiffres uniquement (sans +, espaces ni 0 initial superflu)
  whatsapp: "2250140586440",
  availability: "Disponible pour de nouvelles missions",
  // Version courte, affichée sur petit écran dans le badge du Hero
  availabilityShort: "Disponible",
  // Phrase d'accroche de la section À propos
  statement: "Je conçois des sites et des applications qui allient code propre, interfaces rapides et résultats concrets.",
  // Grand mot en filigrane derrière la photo du Hero
  heroWatermark: "DÉVELOPPEUR",
  // Étiquettes qui flottent autour de la photo du Hero
  heroTags: ["Web & Mobile", "React · Node.js", "UI Design"],
  // Étiquettes de la carte « méthode » de la section À propos
  approachTags: ["Code propre", "Interfaces rapides", "Responsive", "Accessibilité"],
  avatar: "/assets/images/profil/profile.jpeg",
  cvFile: "/assets/documents/CV ange-cedric.pdf",
};

/**
 * Construit un lien WhatsApp (wa.me), avec un message pré-rempli facultatif.
 * Tous les liens WhatsApp du site passent par ici : changer `personalInfo.whatsapp`
 * suffit à mettre à jour le site entier.
 */
export const whatsappLink = (message = "") =>
  `https://wa.me/${personalInfo.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const socialLinks = [
  { id: "github", label: "GitHub", href: "https://github.com/drico-dev", icon: GithubIcon },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/ange-cedric-n-goran-374236404", icon: LinkedinIcon },
  { id: "whatsapp", label: "WhatsApp", href: whatsappLink(), icon: WhatsappIcon },
  { id: "email", label: "Email", href: "mailto:angecedric766@gmail.com", icon: Mail },
];

/* ------------------------------------------------------------------ */
/*  Navigation                                                        */
/* ------------------------------------------------------------------ */

export const navLinks = [
  { id: "accueil", label: "Accueil", href: "#accueil" },
  { id: "a-propos", label: "À propos", href: "#a-propos" },
  { id: "competences", label: "Compétences", href: "#competences" },
  { id: "services", label: "Services", href: "#services" },
  { id: "projets", label: "Réalisations", href: "#projets" },
  { id: "contact", label: "Contact", href: "#contact" },
];

/* ------------------------------------------------------------------ */
/*  À propos — statistiques                                           */
/* ------------------------------------------------------------------ */

export const stats = [
  { id: "projets", value: "4+", label: "Projets livrés" },
  { id: "clients", value: "5+", label: "Clients accompagnés" },
  { id: "stack", value: "100%", label: "Code sur mesure" },
  { id: "reponse", value: "< 24h", label: "Temps de réponse" },
];

/* ------------------------------------------------------------------ */
/*  Compétences (regroupées par catégorie)                            */
/* ------------------------------------------------------------------ */

export const skillCategories = [
  {
    id: "frontend",
    title: "Frontend",
    icon: Code2,
    skills: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "Motion (animations)", "HTML5 / CSS3"],
  },
  {
    id: "backend",
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express", "API REST", "Architecture temps réel (Socket.io)"],
  },
  {
    id: "donnees",
    title: "Bases de données",
    icon: Database,
    skills: ["PostgreSQL", "Supabase", "Firebase"],
  },
  {
    id: "mobile",
    title: "Mobile",
    icon: Smartphone,
    skills: ["React Native", "Design d'interfaces mobile", "Applications hybrides"],
  },
  {
    id: "design",
    title: "Design & Identité",
    icon: Palette,
    skills: ["UI Design", "Identité visuelle / logo", "Figma", "Design system"],
  },
  {
    id: "outils",
    title: "Outils",
    icon: Wrench,
    skills: ["Git / GitHub", "Vite", "Vercel / Netlify", "Responsive & accessibilité"],
  },
];

/* ------------------------------------------------------------------ */
/*  Bandeaux défilants de la section Compétences                      */
/* ------------------------------------------------------------------ */

// Deux rangées qui défilent en sens opposé. Gardez des noms courts.
export const marqueeRows = [
  ["React", "Node.js", "Tailwind CSS", "PostgreSQL", "React Native", "Supabase", "Express"],
  ["Figma", "Firebase", "Socket.io", "JavaScript", "Vite", "Git", "UI Design"],
];

/* ------------------------------------------------------------------ */
/*  Services proposés                                                 */
/* ------------------------------------------------------------------ */

export const services = [
  {
    id: "site-vitrine",
    icon: Globe,
    title: "Sites vitrines & e-commerce",
    description:
      "Sites modernes, rapides et responsives pour présenter une activité et convertir les visiteurs en clients.",
  },
  {
    id: "app-sur-mesure",
    icon: Braces,
    title: "Applications web sur mesure",
    description:
      "Outils métier, tableaux de bord et systèmes de gestion en temps réel adaptés à un besoin précis.",
  },
  {
    id: "mobile",
    icon: MonitorSmartphone,
    title: "Applications mobiles",
    description:
      "Interfaces mobiles fluides et cohérentes, pensées pour l'usage réel de vos utilisateurs.",
  },
  {
    id: "identite",
    icon: PenTool,
    title: "Identité visuelle",
    description:
      "Logos et éléments de marque cohérents avec le positionnement de votre entreprise.",
  },
  {
    id: "maintenance",
    icon: Wrench,
    title: "Maintenance & évolutions",
    description:
      "Suivi, corrections et ajout de nouvelles fonctionnalités après la mise en ligne.",
  },
  {
    id: "conseil",
    icon: Rocket,
    title: "Conseil technique",
    description:
      "Choix d'architecture et de stack technique adaptés à la taille réelle du projet.",
  },
];

/* ------------------------------------------------------------------ */
/*  Réalisations / Projets                                            */
/*  category sert au filtrage dans la section "Réalisations".         */
/*  type, stack, role et year remplissent la fiche technique de la    */
/*  carte ; une ligne vide ("") n'est pas affichée.                   */
/* ------------------------------------------------------------------ */

export const projectCategories = ["Tous", "Sites vitrines", "Applications", "Identité visuelle"];

export const projects = [
  {
    id: "lulu-restaurant-site",
    title: "LULU Restaurant — Site vitrine",
    category: "Sites vitrines",
    description:
      "Site vitrine haut de gamme pour un restaurant de cuisine contemporaine : menu filtrable par catégorie, galerie, réservation en ligne et call-to-action WhatsApp direct.",
    stack: ["React", "Tailwind CSS", "DaisyUI","JavaScript"],
    type: "Site vitrine",
    role: "Design & développement",
    year: "",
    image: "/assets/projects/lulu-restaurant.webp",
    links: { demo: "", code: "" },
    featured: true,
  },
 
  
  {
    id: "site-agence-web",
    title: "Site vitrine — Activité freelance",
    category: "Sites vitrines",
    description:
      "Site premium pour présenter une offre de développement web freelance : formules tarifaires, processus en 4 étapes, réalisations et prise de contact via WhatsApp.",
    stack: ["React", "Tailwind CSS", "Vite", "JavaScript"],
    type: "Site vitrine",
    role: "Design & développement",
    year: "",
    image: "/assets/projects/site-agence.webp", 
    links: { demo: "", code: "https://github.com/drico-dev/Site-vitrine-Drico-dev" },
    featured: false,
  },
  
  {
    id: "site vitrine agence forestière",
    title: "AGENCE FORESTIÈRE — Site vitrine",
    category: "Sites vitrines",
    description:
      "Site de présentation pour une agence forestière, avec un design éco-responsable et une navigation intuitive.",
    stack: ["React", "Tailwind CSS", "Vite", "JavaScript"],
    type: "Site vitrine",
    role: "Design & développement",
    year: "",
    image: "/assets/projects/agence-forestiere.webp",
    links: { demo: "", code: "https://github.com/drico-dev/projet-site-f-ret" },
    featured: false,
  },
  {
    id: "Portfolio Drico-dev",
    title: "Portfolio Drico-dev — Site vitrine",
    category: "Sites vitrines",
    description:
      "présentation de ma personne, de mes compétences et de mes réalisations en tant que développeur web et mobile freelance.",
    stack: ["React", "Tailwind CSS", "Vite", "JavaScript"],
    type: "Site vitrine",
    role: "Design & développement",
    year: "2026",
    image: "/assets/projects/portfolio.webp",
    links: { demo: "", code: "" },
    featured: false,
  },
  
];

/* ------------------------------------------------------------------ */
/*  Contact                                                            */
/* ------------------------------------------------------------------ */

export const contactMethods = [
  { id: "email", icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { id: "phone", icon: Phone, label: "Téléphone", value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s+/g, "")}` },
  { id: "location", icon: MapPin, label: "Localisation", value: personalInfo.location, href: "" },
];

// Formulaire de contact : à l'envoi, il ouvre WhatsApp avec un message pré-rempli.
export const contactForm = {
  // Message d'ouverture du bouton « Discuter sur WhatsApp » (sans passer par le formulaire)
  quickMessage: "Bonjour Ange-Cédric, je vous contacte depuis votre portfolio.",
  projectTypes: [
    "Site vitrine",
    "E-commerce",
    "Application web",
    "Application mobile",
    "Identité visuelle",
    "Autre",
  ],
  placeholders: {
    name: "Votre nom ou entreprise",
    message: "Décrivez votre projet : objectif, délai, budget approximatif…",
  },
  submitLabel: "Envoyer sur WhatsApp",
  note: "Le bouton ouvre WhatsApp avec votre message déjà rédigé : il ne reste qu'à l'envoyer.",
};

// Message envoyé sur WhatsApp à partir des champs du formulaire
export const buildContactMessage = ({ name, projectType, message }) =>
  [
    `Bonjour Ange-Cédric, je suis ${name}.`,
    projectType ? `Type de projet : ${projectType}` : null,
    "",
    message,
  ]
    .filter((line) => line !== null)
    .join("\n");

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */

export const footerLinks = navLinks;

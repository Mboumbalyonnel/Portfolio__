// Contenu du portfolio en français et en anglais
export type Langue = "fr" | "en";

export const CONTACT = {
  nom: "Lyonnel Mboumba",
  email: "lyonnelmboumba2003@gmail.com",
  linkedin: "https://www.linkedin.com/in/lyonnel-mboumba-b053ba296/",
  github: "https://github.com/Mboumbalyonnel",
};

const fr = {
  metaTitre: "Lyonnel Mboumba · Data Analyst & Data Engineer",
  metaDescription:
    "Lyonnel Mboumba, Data Analyst & Data Engineer : pipelines de données, tableaux de bord Power BI, Databricks, SQL et Python.",
  nav: { projets: "Projets", experience: "Expérience", competences: "Compétences", contact: "Contact", cv: "CV" },
  role: "Data Analyst & Data Engineer",
  accroche: "Je construis les pipelines et les tableaux de bord sur lesquels les équipes s'appuient.",
  boutonProjets: "Voir mes projets",
  boutonCv: "Télécharger mon CV",
  sectionCompetences: "Compétences",
  titreCompetences: "Mes outils au quotidien",
  sectionProjets: "Projets",
  titreProjets: "Réalisations",
  groupeBi: "Data Analyst / BI",
  groupeEngineering: "Data Engineering",
  projet: (n: number) => `${n} projet${n > 1 ? "s" : ""}`,
  aucunProjet: "Projets bientôt disponibles.",
  voirPlus: "Voir plus",
  details: "Détails",
  fermer: "Fermer",
  precedente: "Image précédente",
  suivante: "Image suivante",
  menu: "Menu",
  sectionAPropos: "À propos",
  titreAPropos: "Mon approche",
  presentation:
    "Data Analyst et Data Engineer, je conçois des pipelines de données (Azure Data Factory, Databricks, dbt, Snowflake) et des tableaux de bord Power BI au service du pilotage. J'ai travaillé sur des données bancaires chez STB Bank et sur la détection d'anomalies de facturation par IA chez OrcaDeep. Ma méthode : d'abord des données fiables, ensuite des indicateurs clairs que les équipes utilisent vraiment.",
  encadre: [
    ["Spécialités", "Data Engineering · BI & reporting"],
    ["Expérience", "OrcaDeep · STB Bank"],
    ["Formation", "Ingénierie informatique · Big Data"],
    ["Langues", "Français · Anglais"],
  ],
  sectionParcours: "Parcours",
  titreParcours: "Expérience et formation",
  experiences: "Expérience",
  formation: "Formation",
  certifications: "Certifications",
  titreContact: "Travaillons ensemble",
  texteContact: "Un poste ou un projet data ? Écrivez-moi, je réponds rapidement.",
  droits: "Tous droits réservés.",
  autreLangue: { code: "EN", href: "/en", label: "English version" },
};

const en: typeof fr = {
  metaTitre: "Lyonnel Mboumba · Data Analyst & Data Engineer",
  metaDescription:
    "Lyonnel Mboumba, Data Analyst & Data Engineer: data pipelines, Power BI dashboards, Databricks, SQL and Python.",
  nav: { projets: "Projects", experience: "Experience", competences: "Skills", contact: "Contact", cv: "Resume" },
  role: "Data Analyst & Data Engineer",
  accroche: "I build the pipelines and dashboards teams rely on.",
  boutonProjets: "See my projects",
  boutonCv: "Download my resume",
  sectionCompetences: "Skills",
  titreCompetences: "My everyday toolkit",
  sectionProjets: "Projects",
  titreProjets: "Selected work",
  groupeBi: "Data Analyst / BI",
  groupeEngineering: "Data Engineering",
  projet: (n: number) => `${n} project${n > 1 ? "s" : ""}`,
  aucunProjet: "Projects coming soon.",
  voirPlus: "See more",
  details: "Details",
  fermer: "Close",
  precedente: "Previous image",
  suivante: "Next image",
  menu: "Menu",
  sectionAPropos: "About",
  titreAPropos: "My approach",
  presentation:
    "As a Data Analyst and Data Engineer, I design data pipelines (Azure Data Factory, Databricks, dbt, Snowflake) and Power BI dashboards that support decision-making. I've worked on banking data at STB Bank and on AI-driven invoice anomaly detection at OrcaDeep. My approach: reliable data first, then clear metrics teams actually use.",
  encadre: [
    ["Focus", "Data Engineering · BI & reporting"],
    ["Experience", "OrcaDeep · STB Bank"],
    ["Education", "Computer Engineering · Big Data"],
    ["Languages", "French · English"],
  ],
  sectionParcours: "Background",
  titreParcours: "Experience and education",
  experiences: "Experience",
  formation: "Education",
  certifications: "Certifications",
  titreContact: "Let's work together",
  texteContact: "A role or a data project? Get in touch, I reply quickly.",
  droits: "All rights reserved.",
  autreLangue: { code: "FR", href: "/", label: "Version française" },
};

export const TEXTES = { fr, en };

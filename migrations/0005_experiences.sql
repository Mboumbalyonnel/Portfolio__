-- Expériences modifiables depuis l'admin (FR + EN, ordre d'affichage)
-- points : une réalisation par ligne ; outils : séparés par des virgules
CREATE TABLE IF NOT EXISTS experiences (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  poste TEXT NOT NULL,
  poste_en TEXT NOT NULL DEFAULT '',
  entreprise TEXT NOT NULL DEFAULT '',
  lieu TEXT NOT NULL DEFAULT '',
  type TEXT NOT NULL DEFAULT '',
  type_en TEXT NOT NULL DEFAULT '',
  periode TEXT NOT NULL DEFAULT '',
  periode_en TEXT NOT NULL DEFAULT '',
  points TEXT NOT NULL DEFAULT '',
  points_en TEXT NOT NULL DEFAULT '',
  outils TEXT NOT NULL DEFAULT '',
  ordre INTEGER NOT NULL DEFAULT 0
);

INSERT INTO experiences (poste, poste_en, entreprise, lieu, type, type_en, periode, periode_en, points, points_en, outils, ordre) VALUES
  ('AI & Software Engineer', 'AI & Software Engineer', 'OrcaDeep', 'Tunis', 'Stage', 'Internship',
   'Oct. 2026 – Déc. 2026', 'Oct. 2026 – Dec. 2026',
   'Détection d''anomalies de facturation par analyse de données et IA.
Conception du traitement et de la structuration des données financières.
Interface web interactive en Next.js.',
   'Invoice anomaly detection using data analysis and AI.
Designed the processing and structuring of financial data.
Interactive web interface built with Next.js.',
   'Python, scikit-learn, FastAPI, PostgreSQL, Next.js', 1),
  ('Data Analyst', 'Data Analyst', 'STB Bank', 'Tunis', 'Stage', 'Internship',
   'Févr. 2025 – Juin 2025', 'Feb. 2025 – Jun. 2025',
   'Collecte, nettoyage et traitement des données.
Analyse et modélisation des données ; tableaux de bord et reporting.
Modèles prédictifs par apprentissage automatique.',
   'Data collection, cleaning and processing.
Data analysis and modeling; dashboards and reporting.
Predictive models using machine learning.',
   'Python, Power BI', 2);

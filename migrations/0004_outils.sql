-- Outils (logos) et compétences écrites, modifiables depuis l'admin
-- logo : « integre:xxx » pour un logo fourni avec le site, sinon clé d une image envoyée
CREATE TABLE IF NOT EXISTS outils (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL,
  logo TEXT NOT NULL,
  ordre INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS competences (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL,
  nom_en TEXT NOT NULL DEFAULT '',
  ordre INTEGER NOT NULL DEFAULT 0
);

INSERT INTO outils (nom, logo, ordre) VALUES
  ('SQL', 'integre:sql', 1),
  ('Power BI', 'integre:powerbi', 2),
  ('Databricks', 'integre:databricks', 3),
  ('Python', 'integre:python', 4),
  ('Apache Airflow', 'integre:airflow', 5),
  ('Microsoft Fabric', 'integre:fabric', 6);

INSERT INTO competences (nom, nom_en, ordre) VALUES
  ('ETL / ELT', 'ETL / ELT', 1),
  ('Collecte et transformation de données', 'Data collection and transformation', 2),
  ('Nettoyage et préparation des données', 'Data cleaning and preparation', 3),
  ('Modélisation de bases de données', 'Database modeling', 4),
  ('Pipelines de données', 'Data pipelines', 5),
  ('Analyse exploratoire des données (EDA)', 'Exploratory data analysis (EDA)', 6),
  ('Création de tableaux de bord', 'Dashboard design', 7),
  ('Visualisation de données', 'Data visualization', 8),
  ('Reporting et indicateurs de performance (KPI)', 'Reporting and KPIs', 9),
  ('Entraînement et évaluation de modèles', 'Model training and evaluation', 10);

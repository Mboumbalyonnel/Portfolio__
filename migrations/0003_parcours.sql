-- Formation et certifications modifiables depuis l'admin (FR + EN, ordre d'affichage)
CREATE TABLE IF NOT EXISTS formations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  diplome TEXT NOT NULL,
  diplome_en TEXT NOT NULL DEFAULT '',
  ecole TEXT NOT NULL DEFAULT '',
  periode TEXT NOT NULL DEFAULT '',
  periode_en TEXT NOT NULL DEFAULT '',
  ordre INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS certifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL,
  nom_en TEXT NOT NULL DEFAULT '',
  organisme TEXT NOT NULL DEFAULT '',
  date TEXT NOT NULL DEFAULT '',
  date_en TEXT NOT NULL DEFAULT '',
  ordre INTEGER NOT NULL DEFAULT 0
);

INSERT INTO formations (diplome, diplome_en, ecole, periode, periode_en, ordre) VALUES
  ('Cycle ingénieur en génie informatique', 'Engineering degree in Computer Science', 'Université Centrale · École Polytechnique', '2025 – Présent', '2025 – Present', 1),
  ('Licence en Big Data et analyse de données', 'Bachelor''s in Big Data and Data Analysis', 'Université Centrale · École IT', '2022 – 2025', '2022 – 2025', 2);

INSERT INTO certifications (nom, nom_en, organisme, date, date_en, ordre) VALUES
  ('Data Analysis Using Python', 'Data Analysis Using Python', 'IBM', 'Juil. 2024', 'Jul. 2024', 1),
  ('Analyse de données avec Python : NumPy, Pandas, Matplotlib', 'Data Analysis with Python: NumPy, Pandas, Matplotlib', 'Udemy', 'Juil. 2024', 'Jul. 2024', 2),
  ('21st Century Skills – Digital Skills', '21st Century Skills – Digital Skills', 'Honoris United Universities', 'Mai 2023', 'May 2023', 3);

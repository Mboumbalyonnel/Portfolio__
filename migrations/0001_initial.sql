-- Projets du portfolio : catégorie « bi » (Data Analyst / BI) ou « engineering » (Data Engineering)
CREATE TABLE IF NOT EXISTS projets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  titre TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  categorie TEXT NOT NULL CHECK (categorie IN ('bi', 'engineering')),
  technologies TEXT NOT NULL DEFAULT '',   -- séparées par des virgules
  github_url TEXT NOT NULL DEFAULT '',
  images TEXT NOT NULL DEFAULT '[]',       -- tableau JSON de clés du stockage
  ordre INTEGER NOT NULL DEFAULT 0,
  cree_le TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Réglages simples (clé du CV dans R2, etc.)
CREATE TABLE IF NOT EXISTS parametres (
  cle TEXT PRIMARY KEY,
  valeur TEXT NOT NULL
);

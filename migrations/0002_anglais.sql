-- Version anglaise des projets (si vide, le texte français est affiché)
ALTER TABLE projets ADD COLUMN titre_en TEXT NOT NULL DEFAULT '';
ALTER TABLE projets ADD COLUMN description_en TEXT NOT NULL DEFAULT '';

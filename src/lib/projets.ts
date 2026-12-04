import { env } from "./env";

export type Categorie = "bi" | "engineering";

export type Projet = {
  id: number;
  titre: string;
  description: string;
  titre_en: string;
  description_en: string;
  categorie: Categorie;
  technologies: string[];
  github_url: string;
  images: string[]; // clés du stockage KV
  ordre: number;
};

type Ligne = Omit<Projet, "technologies" | "images"> & { technologies: string; images: string };

function versProjet(l: Ligne): Projet {
  let images: string[] = [];
  try {
    images = JSON.parse(l.images);
  } catch {}
  return {
    ...l,
    technologies: l.technologies
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
    images,
  };
}

export async function listerProjets(): Promise<Projet[]> {
  const { results } = await env()
    .DB.prepare("SELECT * FROM projets ORDER BY ordre ASC, id DESC")
    .all<Ligne>();
  return results.map(versProjet);
}

export async function lireProjet(id: number): Promise<Projet | null> {
  const l = await env().DB.prepare("SELECT * FROM projets WHERE id = ?").bind(id).first<Ligne>();
  return l ? versProjet(l) : null;
}

export async function lireParametre(cle: string): Promise<string | null> {
  const l = await env()
    .DB.prepare("SELECT valeur FROM parametres WHERE cle = ?")
    .bind(cle)
    .first<{ valeur: string }>();
  return l?.valeur ?? null;
}

export async function ecrireParametre(cle: string, valeur: string) {
  await env()
    .DB.prepare(
      "INSERT INTO parametres (cle, valeur) VALUES (?, ?) ON CONFLICT(cle) DO UPDATE SET valeur = excluded.valeur",
    )
    .bind(cle, valeur)
    .run();
}

/** URL publique d'un fichier stocké dans KV */
export function urlFichier(cle: string) {
  return `/fichiers/${cle}`;
}

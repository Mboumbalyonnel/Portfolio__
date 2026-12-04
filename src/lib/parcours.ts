import { env } from "./env";

export type Formation = {
  id: number;
  diplome: string;
  diplome_en: string;
  ecole: string;
  periode: string;
  periode_en: string;
  ordre: number;
};

export type Certification = {
  id: number;
  nom: string;
  nom_en: string;
  organisme: string;
  date: string;
  date_en: string;
  ordre: number;
};

export type Experience = {
  id: number;
  poste: string;
  poste_en: string;
  entreprise: string;
  lieu: string;
  type: string;
  type_en: string;
  periode: string;
  periode_en: string;
  points: string;
  points_en: string;
  outils: string;
  ordre: number;
};

export async function listerExperiences(): Promise<Experience[]> {
  const { results } = await env().DB.prepare("SELECT * FROM experiences ORDER BY ordre ASC, id ASC").all<Experience>();
  return results;
}

/** Découpe un texte multiligne ou une liste à virgules */
export const lignes = (t: string) => t.split("\n").map((l) => l.trim()).filter(Boolean);
export const virgules = (t: string) => t.split(",").map((l) => l.trim()).filter(Boolean);

export type Outil ={ id: number; nom: string; logo: string; ordre: number };
export type Competence = { id: number; nom: string; nom_en: string; ordre: number };

export async function listerOutils(): Promise<Outil[]> {
  const { results } = await env().DB.prepare("SELECT * FROM outils ORDER BY ordre ASC, id ASC").all<Outil>();
  return results;
}

export async function listerCompetences(): Promise<Competence[]> {
  const { results } = await env().DB.prepare("SELECT * FROM competences ORDER BY ordre ASC, id ASC").all<Competence>();
  return results;
}

export async function listerFormations(): Promise<Formation[]> {
  const { results } = await env().DB.prepare("SELECT * FROM formations ORDER BY ordre ASC, id ASC").all<Formation>();
  return results;
}

export async function listerCertifications(): Promise<Certification[]> {
  const { results } = await env().DB.prepare("SELECT * FROM certifications ORDER BY ordre ASC, id ASC").all<Certification>();
  return results;
}

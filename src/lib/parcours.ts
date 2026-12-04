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

export type Outil = { id: number; nom: string; logo: string; ordre: number };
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

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { estConnecte, fermerSession, motDePasseValide, ouvrirSession } from "@/lib/auth";
import { env } from "@/lib/env";
import { enregistrerFichier, supprimerFichier } from "@/lib/stockage";
import { ecrireParametre, lireParametre, lireProjet } from "@/lib/projets";

const TYPES_IMAGES = ["image/png", "image/jpeg", "image/webp", "image/gif", "image/avif"];
const TAILLE_MAX_IMAGE = 8 * 1024 * 1024;
const TAILLE_MAX_CV = 10 * 1024 * 1024;

export type EtatFormulaire = { erreur?: string; ok?: string } | undefined;

async function garde() {
  if (!(await estConnecte())) redirect("/admin/connexion");
}

// ---------- Connexion ----------

export async function seConnecter(_e: EtatFormulaire, form: FormData): Promise<EtatFormulaire> {
  const mdp = String(form.get("motDePasse") ?? "");
  if (!(await motDePasseValide(mdp))) return { erreur: "Mot de passe incorrect." };
  await ouvrirSession();
  redirect("/admin");
}

export async function seDeconnecter() {
  await fermerSession();
  redirect("/admin/connexion");
}

// ---------- Projets ----------

function extension(nom: string, type: string) {
  const ext = nom.split(".").pop()?.toLowerCase();
  if (ext && /^[a-z0-9]{2,5}$/.test(ext)) return ext;
  return type.split("/")[1] ?? "bin";
}

async function envoyerImages(fichiers: File[]): Promise<string[]> {
  const cles: string[] = [];
  for (const f of fichiers) {
    if (!f || f.size === 0) continue;
    if (!TYPES_IMAGES.includes(f.type)) throw new Error(`« ${f.name} » n'est pas une image acceptée (PNG, JPG, WebP, GIF, AVIF).`);
    if (f.size > TAILLE_MAX_IMAGE) throw new Error(`« ${f.name} » dépasse 8 Mo.`);
    const cle = `projets/${crypto.randomUUID()}.${extension(f.name, f.type)}`;
    await enregistrerFichier(cle, await f.arrayBuffer(), f.type);
    cles.push(cle);
  }
  return cles;
}

function lireChamps(form: FormData) {
  const titre = String(form.get("titre") ?? "").trim();
  const categorie = String(form.get("categorie") ?? "");
  const github = String(form.get("github_url") ?? "").trim();
  if (!titre) throw new Error("Le titre est obligatoire.");
  if (categorie !== "bi" && categorie !== "engineering") throw new Error("Catégorie invalide.");
  if (github && !/^https?:\/\//.test(github)) throw new Error("Le lien GitHub doit commencer par https://");
  return {
    titre,
    categorie,
    description: String(form.get("description") ?? "").trim(),
    titre_en: String(form.get("titre_en") ?? "").trim(),
    description_en: String(form.get("description_en") ?? "").trim(),
    technologies: String(form.get("technologies") ?? "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .join(", "),
    github_url: github,
    ordre: Number(form.get("ordre") ?? 0) || 0,
  };
}

export async function enregistrerProjet(_e: EtatFormulaire, form: FormData): Promise<EtatFormulaire> {
  await garde();
  const id = Number(form.get("id") ?? 0);
  try {
    const c = lireChamps(form);
    const nouvelles = await envoyerImages(form.getAll("images") as File[]);
    const db = env().DB;

    if (id) {
      const existant = await lireProjet(id);
      if (!existant) return { erreur: "Projet introuvable." };
      const aSupprimer = new Set(form.getAll("supprimer_image").map(String));
      const conservees = existant.images.filter((k) => !aSupprimer.has(k));
      for (const k of aSupprimer) if (existant.images.includes(k)) await supprimerFichier(k);
      await db
        .prepare(
          "UPDATE projets SET titre=?, description=?, titre_en=?, description_en=?, categorie=?, technologies=?, github_url=?, ordre=?, images=? WHERE id=?",
        )
        .bind(c.titre, c.description, c.titre_en, c.description_en, c.categorie, c.technologies, c.github_url, c.ordre, JSON.stringify([...conservees, ...nouvelles]), id)
        .run();
    } else {
      await db
        .prepare(
          "INSERT INTO projets (titre, description, titre_en, description_en, categorie, technologies, github_url, ordre, images) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        )
        .bind(c.titre, c.description, c.titre_en, c.description_en, c.categorie, c.technologies, c.github_url, c.ordre, JSON.stringify(nouvelles))
        .run();
    }
  } catch (e) {
    return { erreur: e instanceof Error ? e.message : "Erreur inattendue." };
  }
  revalidatePath("/");
  redirect("/admin");
}

export async function supprimerProjet(form: FormData) {
  await garde();
  const id = Number(form.get("id"));
  const p = await lireProjet(id);
  if (p) {
    for (const k of p.images) await supprimerFichier(k);
    await env().DB.prepare("DELETE FROM projets WHERE id = ?").bind(id).run();
  }
  revalidatePath("/");
  redirect("/admin");
}

// ---------- CV ----------

export async function remplacerCv(_e: EtatFormulaire, form: FormData): Promise<EtatFormulaire> {
  await garde();
  const f = form.get("cv");
  if (!(f instanceof File) || f.size === 0) return { erreur: "Choisissez un fichier PDF." };
  if (f.type !== "application/pdf") return { erreur: "Le CV doit être un PDF." };
  if (f.size > TAILLE_MAX_CV) return { erreur: "Le PDF dépasse 10 Mo." };

  const ancien = await lireParametre("cv");
  const cle = `cv/${Date.now()}.pdf`;
  await enregistrerFichier(cle, await f.arrayBuffer(), "application/pdf");
  await ecrireParametre("cv", cle);
  await ecrireParametre("cv_nom", f.name);
  if (ancien) await supprimerFichier(ancien);
  revalidatePath("/admin");
  return { ok: `CV mis à jour : ${f.name}` };
}

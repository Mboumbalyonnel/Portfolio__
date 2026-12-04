"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { estConnecte } from "@/lib/auth";
import { env } from "@/lib/env";
import { enregistrerFichier, supprimerFichier } from "@/lib/stockage";

const TYPES_LOGO = ["image/svg+xml", "image/png", "image/webp", "image/jpeg"];
const TAILLE_MAX = 2 * 1024 * 1024;

async function garde() {
  if (!(await estConnecte())) redirect("/admin/connexion");
}

const texte = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const ordre = (f: FormData) => Number(f.get("ordre") ?? 0) || 0;

function rafraichir() {
  revalidatePath("/");
  revalidatePath("/en");
  revalidatePath("/admin/outils");
}

/** Enregistre le logo ; renvoie sa clé, ou null si aucun fichier */
async function envoyerLogo(f: FormData): Promise<string | null> {
  const fichier = f.get("logo");
  if (!(fichier instanceof File) || fichier.size === 0) return null;
  if (!TYPES_LOGO.includes(fichier.type)) throw new Error("Logo : SVG, PNG, WebP ou JPG uniquement.");
  if (fichier.size > TAILLE_MAX) throw new Error("Logo : 2 Mo maximum.");
  const ext = fichier.type === "image/svg+xml" ? "svg" : fichier.type.split("/")[1];
  const cle = `outils/${crypto.randomUUID()}.${ext}`;
  await enregistrerFichier(cle, await fichier.arrayBuffer(), fichier.type);
  return cle;
}

async function supprimerLogoEnvoye(logo: string | undefined) {
  if (logo && !logo.startsWith("integre:")) await supprimerFichier(logo);
}

// ---------- Outils (logos) ----------

export type EtatOutil = { erreur?: string } | undefined;

export async function enregistrerOutil(_e: EtatOutil, form: FormData): Promise<EtatOutil> {
  await garde();
  const id = Number(form.get("id") ?? 0);
  const nom = texte(form, "nom");
  if (!nom) return { erreur: "Le nom est obligatoire." };
  const db = env().DB;
  try {
    const nouveauLogo = (await envoyerLogo(form)) ?? (texte(form, "integre") ? `integre:${texte(form, "integre")}` : null);
    if (id) {
      const ancien = await db.prepare("SELECT logo FROM outils WHERE id = ?").bind(id).first<{ logo: string }>();
      if (nouveauLogo && ancien && nouveauLogo !== ancien.logo) await supprimerLogoEnvoye(ancien.logo);
      await db
        .prepare("UPDATE outils SET nom = ?, ordre = ?, logo = COALESCE(?, logo) WHERE id = ?")
        .bind(nom, ordre(form), nouveauLogo, id)
        .run();
    } else {
      if (!nouveauLogo) return { erreur: "Choisissez un logo (fichier ou logo intégré)." };
      await db.prepare("INSERT INTO outils (nom, logo, ordre) VALUES (?, ?, ?)").bind(nom, nouveauLogo, ordre(form)).run();
    }
  } catch (e) {
    return { erreur: e instanceof Error ? e.message : "Erreur inattendue." };
  }
  rafraichir();
  return undefined;
}

export async function supprimerOutil(form: FormData) {
  await garde();
  const id = Number(form.get("id"));
  const db = env().DB;
  const o = await db.prepare("SELECT logo FROM outils WHERE id = ?").bind(id).first<{ logo: string }>();
  await supprimerLogoEnvoye(o?.logo);
  await db.prepare("DELETE FROM outils WHERE id = ?").bind(id).run();
  rafraichir();
}

// ---------- Compétences écrites ----------

export async function enregistrerCompetence(form: FormData) {
  await garde();
  const id = Number(form.get("id") ?? 0);
  const nom = texte(form, "nom");
  if (!nom) return;
  const db = env().DB;
  if (id) {
    await db.prepare("UPDATE competences SET nom = ?, nom_en = ?, ordre = ? WHERE id = ?").bind(nom, texte(form, "nom_en"), ordre(form), id).run();
  } else {
    await db.prepare("INSERT INTO competences (nom, nom_en, ordre) VALUES (?, ?, ?)").bind(nom, texte(form, "nom_en"), ordre(form)).run();
  }
  rafraichir();
}

export async function supprimerCompetence(form: FormData) {
  await garde();
  await env().DB.prepare("DELETE FROM competences WHERE id = ?").bind(Number(form.get("id"))).run();
  rafraichir();
}

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { estConnecte } from "@/lib/auth";
import { env } from "@/lib/env";

async function garde() {
  if (!(await estConnecte())) redirect("/admin/connexion");
}

const texte = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

function rafraichir() {
  revalidatePath("/");
  revalidatePath("/en");
  revalidatePath("/admin/parcours");
}

// ---------- Expériences ----------

export async function enregistrerExperience(form: FormData) {
  await garde();
  const id = Number(form.get("id") ?? 0);
  const v = [
    texte(form, "poste"),
    texte(form, "poste_en"),
    texte(form, "entreprise"),
    texte(form, "lieu"),
    texte(form, "type"),
    texte(form, "type_en"),
    texte(form, "periode"),
    texte(form, "periode_en"),
    texte(form, "points"),
    texte(form, "points_en"),
    texte(form, "outils"),
    Number(form.get("ordre") ?? 0) || 0,
  ];
  if (!v[0]) return;
  const db = env().DB;
  if (id) {
    await db
      .prepare(
        "UPDATE experiences SET poste=?, poste_en=?, entreprise=?, lieu=?, type=?, type_en=?, periode=?, periode_en=?, points=?, points_en=?, outils=?, ordre=? WHERE id=?",
      )
      .bind(...v, id)
      .run();
  } else {
    await db
      .prepare(
        "INSERT INTO experiences (poste, poste_en, entreprise, lieu, type, type_en, periode, periode_en, points, points_en, outils, ordre) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      )
      .bind(...v)
      .run();
  }
  rafraichir();
}

export async function supprimerExperience(form: FormData) {
  await garde();
  await env().DB.prepare("DELETE FROM experiences WHERE id = ?").bind(Number(form.get("id"))).run();
  rafraichir();
}

// ---------- Formation ----------

export async function enregistrerFormation(form: FormData) {
  await garde();
  const id = Number(form.get("id") ?? 0);
  const v = [
    texte(form, "diplome"),
    texte(form, "diplome_en"),
    texte(form, "ecole"),
    texte(form, "periode"),
    texte(form, "periode_en"),
    Number(form.get("ordre") ?? 0) || 0,
  ];
  if (!v[0]) return;
  const db = env().DB;
  if (id) {
    await db
      .prepare("UPDATE formations SET diplome=?, diplome_en=?, ecole=?, periode=?, periode_en=?, ordre=? WHERE id=?")
      .bind(...v, id)
      .run();
  } else {
    await db
      .prepare("INSERT INTO formations (diplome, diplome_en, ecole, periode, periode_en, ordre) VALUES (?, ?, ?, ?, ?, ?)")
      .bind(...v)
      .run();
  }
  rafraichir();
}

export async function supprimerFormation(form: FormData) {
  await garde();
  await env().DB.prepare("DELETE FROM formations WHERE id = ?").bind(Number(form.get("id"))).run();
  rafraichir();
}

// ---------- Certifications ----------

export async function enregistrerCertification(form: FormData) {
  await garde();
  const id = Number(form.get("id") ?? 0);
  const v = [
    texte(form, "nom"),
    texte(form, "nom_en"),
    texte(form, "organisme"),
    texte(form, "date"),
    texte(form, "date_en"),
    Number(form.get("ordre") ?? 0) || 0,
  ];
  if (!v[0]) return;
  const db = env().DB;
  if (id) {
    await db
      .prepare("UPDATE certifications SET nom=?, nom_en=?, organisme=?, date=?, date_en=?, ordre=? WHERE id=?")
      .bind(...v, id)
      .run();
  } else {
    await db
      .prepare("INSERT INTO certifications (nom, nom_en, organisme, date, date_en, ordre) VALUES (?, ?, ?, ?, ?, ?)")
      .bind(...v)
      .run();
  }
  rafraichir();
}

export async function supprimerCertification(form: FormData) {
  await garde();
  await env().DB.prepare("DELETE FROM certifications WHERE id = ?").bind(Number(form.get("id"))).run();
  rafraichir();
}

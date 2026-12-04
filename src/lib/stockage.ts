import { env } from "./env";

// Stockage des fichiers (images des projets, logos, CV) dans Workers KV :
// gratuit sans carte bancaire, 25 Mo maximum par fichier.

type Meta = { type: string };

export async function enregistrerFichier(cle: string, donnees: ArrayBuffer, type: string) {
  await env().FICHIERS.put(cle, donnees, { metadata: { type } satisfies Meta });
}

export async function lireFichier(cle: string): Promise<{ donnees: ArrayBuffer; type: string } | null> {
  const { value, metadata } = await env().FICHIERS.getWithMetadata<Meta>(cle, "arrayBuffer");
  if (!value) return null;
  return { donnees: value, type: metadata?.type ?? "application/octet-stream" };
}

export async function supprimerFichier(cle: string) {
  await env().FICHIERS.delete(cle);
}

import { lireFichier } from "@/lib/stockage";

// Sert les fichiers stockés dans Workers KV (images des projets, logos, CV)
export async function GET(_req: Request, ctx: { params: Promise<{ cle: string[] }> }) {
  const { cle } = await ctx.params;
  const fichier = await lireFichier(cle.map(decodeURIComponent).join("/"));
  if (!fichier) return new Response("Introuvable", { status: 404 });

  return new Response(fichier.donnees, {
    headers: {
      "content-type": fichier.type,
      // Les clés sont uniques (UUID) : le fichier ne change jamais
      "cache-control": "public, max-age=31536000, immutable",
      // Un SVG ouvert directement ne peut exécuter aucun script
      "x-content-type-options": "nosniff",
      "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; img-src data:; sandbox",
    },
  });
}

import { lireParametre } from "@/lib/projets";
import { lireFichier } from "@/lib/stockage";

export const dynamic = "force-dynamic";

// Le CV : celui déposé dans l'admin s'il existe, sinon celui livré avec le site.
export async function GET(req: Request) {
  const cle = await lireParametre("cv");
  if (cle) {
    const fichier = await lireFichier(cle);
    if (fichier) {
      return new Response(fichier.donnees, {
        headers: {
          "content-type": "application/pdf",
          "content-disposition": 'inline; filename="CV-Lyonnel-Mboumba.pdf"',
          "cache-control": "no-cache",
        },
      });
    }
  }
  return Response.redirect(new URL("/cv-lyonnel-mboumba.pdf", req.url), 302);
}

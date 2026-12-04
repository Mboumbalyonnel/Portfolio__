import Link from "next/link";
import { LogoGithub } from "@/components/logos";
import { lireParametre, listerProjets, urlFichier, type Projet } from "@/lib/projets";
import { supprimerProjet } from "../actions";
import FormulaireCv from "./FormulaireCv";

const LIBELLES = { bi: "Data Analyst / BI", engineering: "Data Engineering" } as const;

function Liste({ projets }: { projets: Projet[] }) {
  if (projets.length === 0) return <p className="text-sm text-slate-400">Aucun projet pour l&apos;instant.</p>;
  return (
    <ul className="divide-y divide-white/10 rounded-xl border border-white/10">
      {projets.map((p) => (
        <li key={p.id} className="flex items-center gap-4 p-4">
          <div className="h-12 w-20 shrink-0 overflow-hidden rounded bg-white/5">
            {p.images[0] && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={urlFichier(p.images[0])} alt="" className="h-full w-full object-cover" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium text-white">{p.titre}</p>
            <p className="flex items-center gap-2 text-xs text-slate-400">
              {p.images.length} image{p.images.length > 1 ? "s" : ""} · ordre {p.ordre}
              {p.github_url && <LogoGithub className="h-3.5 w-3.5" />}
            </p>
          </div>
          <Link href={`/admin/projets/${p.id}`} className="bouton-secondaire">
            Modifier
          </Link>
          <form action={supprimerProjet}>
            <input type="hidden" name="id" value={p.id} />
            <button className="bouton-danger">Supprimer</button>
          </form>
        </li>
      ))}
    </ul>
  );
}

export default async function TableauAdmin() {
  const [projets, cvNom] = await Promise.all([listerProjets(), lireParametre("cv_nom")]);

  return (
    <div className="space-y-12">
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">Projets</h1>
          <Link href="/admin/projets/nouveau" className="bouton">
            Ajouter un projet
          </Link>
        </div>
        <div className="space-y-8">
          {(["bi", "engineering"] as const).map((cat) => (
            <div key={cat}>
              <h2 className="mb-3 font-semibold text-cyan-300">{LIBELLES[cat]}</h2>
              <Liste projets={projets.filter((p) => p.categorie === cat)} />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h1 className="mb-2 text-2xl font-bold text-white">Mon CV</h1>
        <p className="mb-4 text-sm text-slate-400">
          CV actuel : {cvNom ?? "celui livré avec le site"} ·{" "}
          <a href="/cv" target="_blank" className="text-cyan-300 hover:underline">
            Ouvrir
          </a>
        </p>
        <FormulaireCv />
      </section>
    </div>
  );
}

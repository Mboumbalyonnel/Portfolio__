import { listerCompetences, listerOutils, type Competence } from "@/lib/parcours";
import { enregistrerCompetence, supprimerCompetence } from "../../actions-outils";
import FormulaireOutil from "./FormulaireOutil";

function LigneCompetence({ c }: { c?: Competence }) {
  return (
    <div className="flex flex-wrap items-end gap-3 rounded-xl border border-white/10 p-4">
      <form action={enregistrerCompetence} className="flex flex-1 flex-wrap items-end gap-3">
        {c && <input type="hidden" name="id" value={c.id} />}
        <label className="block min-w-40 flex-1">
          <span className="text-xs text-slate-400">Compétence (FR) *</span>
          <input name="nom" required defaultValue={c?.nom} className="champ mt-1" />
        </label>
        <label className="block min-w-40 flex-1">
          <span className="text-xs text-slate-400">Compétence (EN)</span>
          <input name="nom_en" defaultValue={c?.nom_en} className="champ mt-1" />
        </label>
        <label className="block w-20">
          <span className="text-xs text-slate-400">Ordre</span>
          <input name="ordre" type="number" defaultValue={c?.ordre ?? 0} className="champ mt-1" />
        </label>
        <button className="bouton">{c ? "Enregistrer" : "Ajouter"}</button>
      </form>
      {c && (
        <form action={supprimerCompetence}>
          <input type="hidden" name="id" value={c.id} />
          <button className="bouton-danger">Supprimer</button>
        </form>
      )}
    </div>
  );
}

export default async function PageOutils() {
  const [outils, competences] = await Promise.all([listerOutils(), listerCompetences()]);
  return (
    <div className="space-y-14">
      <p className="text-sm text-slate-400">
        Ordre : le plus petit nombre s&apos;affiche en premier. Pour un nouveau logo, un fichier SVG ou PNG à fond transparent rend le mieux.
      </p>

      <section className="space-y-4">
        <h1 className="text-2xl font-bold text-white">Outils (logos)</h1>
        {outils.map((o) => (
          <FormulaireOutil key={`${o.id}-${o.logo}`} outil={o} />
        ))}
        <h2 className="pt-4 font-semibold text-cyan-300">Ajouter un outil</h2>
        <FormulaireOutil />
      </section>

      <section className="space-y-4">
        <h1 className="text-2xl font-bold text-white">Compétences écrites</h1>
        {competences.map((c) => (
          <LigneCompetence key={c.id} c={c} />
        ))}
        <h2 className="pt-4 font-semibold text-cyan-300">Ajouter une compétence</h2>
        <LigneCompetence />
      </section>
    </div>
  );
}
